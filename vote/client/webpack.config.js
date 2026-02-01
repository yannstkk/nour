const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const path = require('path');
const packageJson = require(path.resolve(__dirname, 'package.json'));

module.exports = {
    entry : {
        admin: './javascript/admin.js',
        votant: './javascript/votant.js',
        chartMin: './javascript/chart.min.js',
        myChart: './javascript/myChart.js',
    },
    output: {
        path: path.resolve(__dirname, '../server/public'),
        filename: 'javascript/[name].bundle.js',
    },

    plugins: [
        new HtmlWebpackPlugin({
            template: "./html/admin-vote.html",
            filename: 'admin-vote.html',
            chunks: ['admin', 'myChart', 'chartMin'],
        }),
        new HtmlWebpackPlugin({
            template: "./html/votant.html",
            filename: 'votant.html',
            chunks: ['votant', 'myChart', 'chartMin'],
        }),
        new HtmlWebpackPlugin({
            template: "./html/about.html",
            filename: 'about.html',
            templateParameters: {
                version: packageJson.version,
                author: packageJson.author || "Inconnu"
            }
        }),
        new CopyWebpackPlugin({
            patterns: [
                { from: './html/index.html', to: 'index.html'},
                { from: './style/', to: 'style/' },
            ]
        })
    ],
    mode: 'development'
};