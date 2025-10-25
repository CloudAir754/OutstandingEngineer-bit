//影响力计算，具体来说计算当日的增值
const {alpha1,alpha2,alpha3,alpha4,alpha5} = require('../config/influenceParams')

/**
 * 计算衰减因子
 * 根据用户不活跃天数计算影响力衰减系数
 * @param {number} inactivityDays - 用户不活跃天数
 * @returns {number} 衰减因子，范围(0,1]
 */
const calculateDecayFactor = (inactivityDays) => {
    return 1 / (1 + 0.01 * Math.pow(inactivityDays, 1.5));
};

/**
 * 计算用户影响力值
 * 基于用户的内容发布、阅读、点赞等行为数据，结合衰减因子计算综合影响力
 * @param {number} post - 发布内容数量
 * @param {number} read - 阅读数量
 * @param {number} likes - 获得点赞数
 * @param {number} tread - 踩或负面反馈数
 * @param {number} comments - 评论数量
 * @param {number} inactivityDays - 用户不活跃天数
 * @returns {number} 计算后的影响力值
 */
function calcInfluence(post, read, likes, tread, comments, inactivityDays) {
    // 根据各行为权重计算基础影响力值，并乘以衰减因子
    return (
        (alpha1 * post) +
        (alpha2 * read) +
        (alpha3 * likes) -
        (alpha4 * tread) +
        (alpha5 * comments)
    ) * calculateDecayFactor(inactivityDays);
}

module.exports = calcInfluence;