// 数据库接口测试脚本
const axios = require('axios');

const BASE_URL = 'http://localhost:3005';

// 测试用户登录接口
async function testUserLogin() {
    console.log('\n=== 测试用户登录接口 ===');
    try {
        const response = await axios.post(`${BASE_URL}/login`, {
            id: 'admin',
            password: 'admin123'
        });
        console.log('登录成功:', response.data);
        return response.data.token;
    } catch (error) {
        console.error('登录失败:', error.response?.data || error.message);
        return null;
    }
}

// 测试社群查询接口
async function testCommunitySearch() {
    console.log('\n=== 测试社群查询接口 ===');
    try {
        const response = await axios.post(`${BASE_URL}/community`, {
            area: '北京'
        });
        console.log('社群查询成功:', response.data);
        return response.data;
    } catch (error) {
        console.error('社群查询失败:', error.response?.data || error.message);
        return null;
    }
}

// 测试影响力指数接口
async function testInfluenceIndex(area) {
    console.log('\n=== 测试影响力指数接口 ===');
    try {
        const response = await axios.post(`${BASE_URL}/index/influence`, {
            area: area
        });
        console.log('影响力指数查询成功:', response.data);
        return response.data;
    } catch (error) {
        console.error('影响力指数查询失败:', error.response?.data || error.message);
        return null;
    }
}

// 测试影响力增长接口
async function testInfluenceIncrease(area) {
    console.log('\n=== 测试影响力增长接口 ===');
    try {
        const response = await axios.post(`${BASE_URL}/index/increase`, {
            area: area
        });
        console.log('影响力增长查询成功:', response.data);
        return response.data;
    } catch (error) {
        console.error('影响力增长查询失败:', error.response?.data || error.message);
        return null;
    }
}

// 测试影响力下降接口
async function testInfluenceDecrease(area) {
    console.log('\n=== 测试影响力下降接口 ===');
    try {
        const response = await axios.post(`${BASE_URL}/index/decrease`, {
            area: area
        });
        console.log('影响力下降查询成功:', response.data);
        return response.data;
    } catch (error) {
        console.error('影响力下降查询失败:', error.response?.data || error.message);
        return null;
    }
}

// 测试数据库工具函数
async function testDbUtils() {
    console.log('\n=== 测试数据库工具函数 ===');
    try {
        // 直接测试 getCommunityId 函数
        const { getCommunityId } = require('./code/end-influence_evaluation/utils/dbUtils');
        const communityId = await getCommunityId('北京');
        console.log('社群ID查询成功:', communityId);
        return communityId;
    } catch (error) {
        console.error('社群ID查询失败:', error.message);
        return null;
    }
}

// 运行所有测试
async function runAllTests() {
    console.log('开始测试数据库相关接口...');
    
    // 测试用户登录
    await testUserLogin();
    
    // 测试社群查询
    const communityData = await testCommunitySearch();
    
    if (communityData && communityData.data && communityData.data.communities.length > 0) {
        const area = communityData.data.communities[0].name;
        console.log(`\n使用社群 "${area}" 测试影响力接口`);
        
        // 测试影响力相关接口
        await testInfluenceIndex(area);
        await testInfluenceIncrease(area);
        await testInfluenceDecrease(area);
    }
    
    // 测试数据库工具函数
    await testDbUtils();
    
    console.log('\n=== 所有测试完成 ===');
}

// 如果直接运行此脚本
if (require.main === module) {
    runAllTests().catch(console.error);
}

module.exports = {
    testUserLogin,
    testCommunitySearch,
    testInfluenceIndex,
    testInfluenceIncrease,
    testInfluenceDecrease,
    testDbUtils,
    runAllTests
};