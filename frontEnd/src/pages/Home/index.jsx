import React, { useState } from "react";
import { Select, Table, message, Row, Col, Button, Typography, List, Card } from "antd";
import axios from "axios";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
const { Option } = Select;
import config from "../../config/serverConfig.js";
import chartConfig from "../../config/chart.js"
import generateFormattedData from "../../utils/convertData.jsx";
import { SearchOutlined, UserOutlined } from "@ant-design/icons";
const { Title, Text } = Typography;

/**
 * Home 页面组件
 * 
 * 该组件用于展示社群影响力相关的数据查询与可视化功能。
 * 用户可以选择社群名称和查询指标，系统将返回对应的 Top10 用户数据，并以图表和表格形式展示。
 * 
 * 主要功能包括：
 * - 社群搜索与选择
 * - 指标类型选择（增长最快、下降最快、影响力最高）
 * - 数据请求与展示
 * - 图表可视化（折线图）
 * - 表格展示详细数据
 */
function Home() {
    // 状态管理
    const [areaOptions, setAreaOptions] = useState([]); // 社群选项列表
    const [selectedArea, setSelectedArea] = useState(null); // 当前选中的社群名称
    const [metric, setMetric] = useState("increase"); // 当前选择的查询指标类型
    const [data, setData] = useState([]); // 查询结果数据
    const [chartData, setChartData] = useState([]); // 图表展示所需的数据
    const [loading, setLoading] = useState(false); // 是否正在加载数据
    const [isDataLoaded, setIsDataLoaded] = useState(false); // 数据是否已加载完成

    /**
     * 处理社群搜索输入
     * @param {string} value - 输入的搜索关键词
     * 
     * 功能说明：
     * - 向后端发送请求获取匹配的社群列表
     * - 更新 areaOptions 状态以供下拉框显示
     */
    const handleSearch = async (value) => {
        if (!value.trim()) {
            setAreaOptions([]);
            return;
        }
        try {
            // 组装请求参数URL；post的内容就是 area:value
            const response = await axios.post(`${config.serverURL}/community`, { area: value });
            setAreaOptions(response.data.data.communities || []);
        } catch (error) {
            message.error("获取社群数据失败: " + error.message);
        }
    };

    /**
     * 获取指定指标的数据
     * 
     * 根据 selectedArea 和 metric 的值，向不同接口发起请求：
     * - increase: 最近一周影响力增长最快的用户
     * - decrease: 最近一周影响力下降最快的用户
     * - most: 社群中影响力最高的用户
     * 
     * 请求成功后更新 data 和 chartData 状态，并设置加载状态为完成。
     */
    const fetchMetricData = async () => {
        if (!selectedArea || !metric) {
            message.warning("请先选择社群名称和查询指标");
            return;
        }

        setLoading(true);
        // 基于不同的 metric(查询指标类型)，组装不同的请求URL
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

                // 生成图表数据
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

                // 生成图表数据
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

    /**
     * 处理社群选择事件
     * @param {string} value - 被选中的社群名称
     */
    const handleAreaSelect = (value) => {
        setSelectedArea(value);
    };

    /**
     * 处理指标类型变更事件
     * @param {string} value - 新选择的指标类型 ("increase", "decrease", "most")
     */
    const handleMetricChange = (value) => {
        setMetric(value);
    };

    /**
     * 表格列配置
     * 
     * 根据当前 metric 类型动态生成表格列：
     * - 基础列：排名、用户ID、等级、当前影响力
     * - 如果不是 most 类型，则额外添加“一周前影响力”和“变化量”列
     */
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


    // 返回页面JSX
    return (
        <div style={{ padding: '20px', marginBottom: '40px' }}>
            {/* 搜索与筛选区域 */}
            <Row gutter={16} align="middle">
                <Col>
                    <Text>领域名称：</Text>
                </Col>
                <Col>
                    <Select
                        showSearch
                        placeholder="请选择领域"
                        style={{ width: 300 }}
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
                        placeholder="请选择查询指标"
                        style={{ width: 350 }}
                        onChange={handleMetricChange}
                        allowClear
                    >
                        <Option value="increase">近一周影响力增长最快的Top 10</Option>
                        <Option value="decrease">近一周影响力下降最快的Top 10</Option>
                        <Option value="most">社群影响力最高Top 10</Option>
                    </Select>
                </Col>
                <Col>
                    <Button
                        type="primary"
                        icon={<SearchOutlined />}
                        onClick={fetchMetricData}
                        loading={loading}
                    >
                        查询
                    </Button>
                </Col>
            </Row>

            {/* 数据展示区域 */}
            <List
                grid={{ gutter: 16, column: 1 }}
                dataSource={data}
            />

            {loading ? (
                // 加载中状态，不会显示图表
                
                <></>
            ) : isDataLoaded ? (
                // 数据已加载，显示图表；数据源自chartData，给到data
                
                <div>
                    {/* 图表展示区 */}
                    {chartData.length > 0 ? (
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey={metric === "most" ? "rank" : "day"} />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                {metric === "most" ? (
                                    <Line
                                        type="monotone"
                                        dataKey="value"
                                        stroke="#8884d8"
                                        activeDot={{ r: 8 }}
                                    />
                                ) : (
                                    data.map((user) => (
                                        <Line
                                            key={user.id}
                                            type="monotone"
                                            dataKey={`user${user.id}`}
                                            stroke={`hsl(${(user.id * 60) % 360}, 70%, 50%)`} // 动态颜色
                                            dot={{ r: 4 }}
                                        />
                                    ))
                                )}
                            </LineChart>
                        </ResponsiveContainer>
                    ) : null}

                    {/* 表格展示区 */}
                    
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
                // 未加载数据时的空状态
                <></>
            )}
        </div>
    );
}

export default Home;