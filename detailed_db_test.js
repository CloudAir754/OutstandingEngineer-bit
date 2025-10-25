// 详细数据库接口测试报告
const axios = require('axios');

const BASE_URL = 'http://localhost:3005';

// 测试用户登录接口
async function testUserLoginDetailed() {
    console.log('\n=== 测试用户登录接口 ===');
    const testCases = [
        { id: 'admin', password: 'admin123', expected: 'success' },
        { id: 'admin', password: 'wrong', expected: 'fail' },
        { id: '', password: '123456', expected: 'fail' }
    ];
    
    for (let i = 0; i < testCases.length; i++) {
        const testCase = testCases[i];
        console.log(`\n测试用例 ${i + 1}: 用户名="${testCase.id}", 密码="${testCase.password}"`);
        try {
            const response = await axios.post(`${BASE_URL}/login`, {
                id: testCase.id,
                password: testCase.password
            });
            console.log(`结果: 成功 - ${JSON.stringify(response.data)}`);
        } catch (error) {
            console.log(`结果: 失败 - ${JSON.stringify(error.response?.data) || error.message}`);
        }
    }
}

// 测试社群查询接口
async function testCommunitySearchDetailed() {
    console.log('\n=== 测试社群查询接口 ===');
    const testCases = [
        { area: '北京', expected: 'success' },
        { area: '上海', expected: 'success' },
        { area: '', expected: 'fail' }
    ];
    
    for (let i = 0; i < testCases.length; i++) {
        const testCase = testCases[i];
        console.log(`\n测试用例 ${i + 1}: 地区="${testCase.area}"`);
        try {
            const response = await axios.post(`${BASE_URL}/community`, {
                area: testCase.area
            });
            console.log(`结果: 成功 - 找到 ${response.data.data.communities.length} 个社群`);
            if (response.data.data.communities.length > 0) {
                console.log('第一个社群信息:', JSON.stringify(response.data.data.communities[0]));
            }
        } catch (error) {
            console.log(`结果: 失败 - ${JSON.stringify(error.response?.data) || error.message}`);
        }
    }
}

// 测试影响力相关接口
async function testInfluenceInterfacesDetailed() {
    console.log('\n=== 测试影响力相关接口 ===');
    
    // 首先获取一个有效的社群名称
    let communityName = '北京社群';
    try {
        const communityResponse = await axios.post(`${BASE_URL}/community`, {
            area: '北京'
        });
        if (communityResponse.data.data.communities.length > 0) {
            communityName = communityResponse.data.data.communities[0].name;
        }
    } catch (error) {
        console.log('获取社群信息失败');
    }
    
    console.log(`\n使用社群: ${communityName}`);
    
    // 测试影响力指数接口
    console.log('\n--- 影响力指数接口 ---');
    try {
        const response = await axios.post(`${BASE_URL}/index/influence`, {
            area: communityName
        });
        console.log(`结果: 成功 - 找到 ${response.data.data.user_influence_most.length} 个用户`);
        if (response.data.data.user_influence_most.length > 0) {
            console.log('第一个用户信息:', JSON.stringify(response.data.data.user_influence_most[0]));
        }
    } catch (error) {
        console.log(`结果: 失败 - ${JSON.stringify(error.response?.data) || error.message}`);
    }
    
    // 测试影响力增长接口
    console.log('\n--- 影响力增长接口 ---');
    try {
        const response = await axios.post(`${BASE_URL}/index/increase`, {
            area: communityName
        });
        console.log(`结果: 成功 - 找到 ${response.data.data.user_influence_increase_most.length} 个用户`);
        if (response.data.data.user_influence_increase_most.length > 0) {
            console.log('第一个用户信息:', JSON.stringify(response.data.data.user_influence_increase_most[0]));
        }
    } catch (error) {
        console.log(`结果: 失败 - ${JSON.stringify(error.response?.data) || error.message}`);
    }
    
    // 测试影响力下降接口
    console.log('\n--- 影响力下降接口 ---');
    try {
        const response = await axios.post(`${BASE_URL}/index/decrease`, {
            area: communityName
        });
        console.log(`结果: 成功 - 找到 ${response.data.data.user_influence_increase_most.length} 个用户`);
        if (response.data.data.user_influence_increase_most.length > 0) {
            console.log('第一个用户信息:', JSON.stringify(response.data.data.user_influence_increase_most[0]));
        }
    } catch (error) {
        console.log(`结果: 失败 - ${JSON.stringify(error.response?.data) || error.message}`);
    }
}

// 测试数据库连接和基本查询
async function testDatabaseConnection() {
    console.log('\n=== 测试数据库连接和基本查询 ===');
    
    try {
        // 测试社群查询
        const response = await axios.post(`${BASE_URL}/community`, {
            area: '北京'
        });
        
        if (response.data.code === 200 && response.data.data.communities.length > 0) {
            console.log('✓ 数据库连接正常');
            console.log('✓ 社群表查询正常');
            console.log('找到的社群:', response.data.data.communities.map(c => c.name).join(', '));
            
            // 测试影响力查询
            const communityName = response.data.data.communities[0].name;
            const influenceResponse = await axios.post(`${BASE_URL}/index/increase`, {
                area: communityName
            });
            
            if (influenceResponse.data.code === 200) {
                console.log('✓ 用户影响力表查询正常');
                console.log(`找到 ${influenceResponse.data.data.user_influence_increase_most.length} 个用户的影响力数据`);
            }
        } else {
            console.log('✗ 数据库查询异常');
        }
    } catch (error) {
        console.log('✗ 数据库连接失败:', error.message);
    }
}

// 生成测试报告
async function generateTestReport() {
    console.log('='.repeat(50));
    console.log('数据库接口测试报告');
    console.log('='.repeat(50));
    console.log('测试时间:', new Date().toLocaleString());
    console.log('服务器地址:', BASE_URL);
    
    await testUserLoginDetailed();
    await testCommunitySearchDetailed();
    await testInfluenceInterfacesDetailed();
    await testDatabaseConnection();
    
    console.log('\n' + '='.repeat(50));
    console.log('测试完成');
    console.log('='.repeat(50));
}

// 如果直接运行此脚本
if (require.main === module) {
    generateTestReport().catch(console.error);
}

module.exports = {
    generateTestReport
};