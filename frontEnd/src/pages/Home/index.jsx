import React, { useState } from "react";
import {Select, Table, message, Row, Col, Button, Typography, List, Card} from "antd";
import axios from "axios";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
const { Option } = Select;
import config from "../../config/serverConfig.js";
import chartConfig from "../../config/chart.js"
import generateFormattedData from "../../utils/convertData.jsx";
import {SearchOutlined, UserOutlined} from "@ant-design/icons";
const { Title, Text } = Typography;

function Home() {
    const [areaOptions, setAreaOptions] = useState([]);
    const [selectedArea, setSelectedArea] = useState(null);
    const [metric, setMetric] = useState("increase");
    const [data, setData] = useState([]);
    const [chartData, setChartData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [isDataLoaded, setIsDataLoaded] = useState(false);

    const handleSearch = async (value) => {
        if (!value.trim()) {
            setAreaOptions([]);
            return;
        }
        try {
            const response = await axios.post(`${config.serverURL}/community`, { area: value });
            setAreaOptions(response.data.data.communities || []);
        } catch (error) {
            message.error("获取社群数据失败: " + error.message);
        }
    };

    const fetchMetricData = async () => {
        if (!selectedArea || !metric) {
            message.warning("请先选择社群名称和查询指标");
            return;
        }

        setLoading(true);
        let endpoint = `${config.serverURL}/index/increase`;
        if (metric === "decrease") {
            endpoint = `${config.serverURL}/index/decrease`;
        } else if (metric === "most") {
            endpoint = `${config.serverURL}/index/influence`;
        }

        try {
            const response = await axios.post(endpoint, { area: selectedArea });
            let resultData;
            if (metric === "most") {
                resultData = response.data.data.user_influence_most;
                setData(resultData);

                const formattedData = resultData.map((item, index) => ({
                    rank: index + 1,
                    value: item.influence,
                }));
                setChartData(formattedData);
            } else {
                resultData = response.data.data;
                if (metric === "increase") {
                    resultData = resultData.user_influence_increase_most;
                } else {
                    resultData = resultData.user_influence_decrease_most;
                }
                setData(resultData);

                const formattedData = generateFormattedData(resultData);
                setChartData(formattedData);
            }
            setIsDataLoaded(true);
        } catch (error) {
            message.error("查询数据失败: " + error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleAreaSelect = (value) => {
        setSelectedArea(value);
    };

    const handleMetricChange = (value) => {
        setMetric(value);
    };

    const columns = [
        { title: "排名", dataIndex: "rank", key: "rank" },
        { title: "用户ID", dataIndex: "id", key: "id" },
        { title: "等级", dataIndex: "level", key: "level" },
        { title: "当前影响力", dataIndex: "influence", key: "influence" },
        ...(metric !== "most"
            ? [
                { title: "一周前影响力", dataIndex: "weekAgoInfluence", key: "weekAgoInfluence" },
                {
                    title: metric === "increase" ? "影响力增长量" : "影响力下降量",
                    dataIndex: "change",
                    key: "change",
                },
            ]
            : []),
    ];

    return (
        <div style={{padding: '20px', marginBottom: '40px'}}>
            <Row gutter={16} align="middle">
                <Col>
                    <Text>领域名称：</Text>
                </Col>
                <Col>
                    <Select
                        showSearch
                        placeholder="请选择领域"
                        style={{width: 200}}
                        onSearch={handleSearch}
                        onSelect={handleAreaSelect}
                        filterOption={false}
                        options={areaOptions.map((community) => ({
                            value: community.name,
                            label: community.name,
                        }))}
                    />
                </Col>
                <Col>
                    <Text>查询指标：</Text>
                </Col>
                <Col>
                    <Select
                        defaultValue="increase"
                        style={{width: 200}}
                        onChange={handleMetricChange}
                    >
                        <Option value="increase">近一周影响力增长最快的Top 10</Option>
                        <Option value="decrease">近一周影响力下降最快的Top 10</Option>
                        <Option value="most">社群影响力最高Top 10</Option>
                    </Select>
                </Col>
                <Col>
                    <Button
                        type="primary"
                        icon={<SearchOutlined/>}
                        onClick={fetchMetricData}
                        loading={loading}
                    >
                        查询
                    </Button>
                </Col>
            </Row>

            <List
                grid={{ gutter: 16, column: 1 }}
                dataSource={data}
            />

            {loading ? (
                //加载数据
                <></>
            ) : isDataLoaded ? (
                <div>
                    {chartData.length > 0 ? (
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3"/>
                                <XAxis dataKey={metric === "most" ? "rank" : "day"}/>
                                <YAxis/>
                                <Tooltip/>
                                <Legend/>
                                {metric === "most" ? (
                                    <Line
                                        type="monotone"
                                        dataKey="value"
                                        stroke="#8884d8"
                                        activeDot={{r: 8}}
                                    />
                                ) : (
                                    data.map((user) => (
                                        <Line
                                            key={user.id}
                                            type="monotone"
                                            dataKey={`user${user.id}`}
                                            stroke={`hsl(${(user.id * 60) % 360}, 70%, 50%)`} // 动态颜色
                                            dot={{r: 4}}
                                        />
                                    ))
                                )}
                            </LineChart>
                        </ResponsiveContainer>
                    ) : null}
                    <Table
                        dataSource={
                            metric === "most"
                                ? data.map((item, index) => ({
                                    ...item,
                                    rank: index + 1,
                                }))
                                : data.map((item, index) => ({
                                    ...item,
                                    weekAgoInfluence: item.recent_influence[0],
                                    influence: item.recent_influence[6],
                                    change:
                                        metric === "increase"
                                            ? item.recent_influence[6] - item.recent_influence[0]
                                            : item.recent_influence[0] - item.recent_influence[6],
                                    rank: index + 1,
                                }))
                        }
                        columns={columns}
                        loading={false}
                        rowKey="id"
                        locale={{
                            emptyText: "暂无数据",
                        }}
                    />
                </div>
            ) : (
                <></>
            )}
        </div>
    );
}

export default Home;
