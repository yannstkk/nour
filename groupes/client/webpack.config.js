const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const path = require('path');

module.exports = {
    entry : {
        students: './javascript/students.js',
        groups: './javascript/groups.js'
    },

    output: {
        path: path.resolve(__dirname, '../server/public'),
        filename: 'javascript/[name].bundle.js',
    },

    module: {
        rules: [
            {
                test: /\.css$/,
                use: ['style-loader', 'css-loader']
            }
        ]
    },

    plugins: [
        new HtmlWebpackPlugin({
            template: "./html/home.html",
            filename: "./html/home.html",
            chuncks: ['home']
        }),
        new HtmlWebpackPlugin({
            template: "./html/students.html",
            filename: "./html/students.html",
            chunks: ['students']
        }),
        new HtmlWebpackPlugin({
            template: "./html/groups.html",
            filename: "./html/groups.html",
            chunks: ['groups']
        }),
        new CopyWebpackPlugin({
            patterns: [
                { from: './style/student.css', to: 'style/student.css'},
                { from: './style/home.css', to: 'style/home.css'},
                { from: './style/group.css', to: 'style/group.css'},
                {from: './images/image.png', to: 'images/image.png'}
            ],
        }),
    ],
    mode: 'development'
};

