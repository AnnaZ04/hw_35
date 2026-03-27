const path = require('path');
const HTMLWebpackPlugin = require('html-webpack-plugin');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
const EslintWebpackPlugin = require('eslint-webpack-plugin');
const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');

module.exports = {
  mode: 'development',
  entry: './src/index.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: '[name].[contenthash].js',
    assetModuleFilename: 'assets/[hash][ext][query]',
  },
  resolve: {  
    extensions: ['.ts', '.js'], 
  },
  module: {
    rules: [
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader'], 
      },
      {
        test: /\.(png|jpg|jpeg|svg|gif|webp)$/,
        type: 'asset/resource', 
      },
      {
        test: /\.(ttf|woff|woff2|eot)$/,
        type: 'asset/resource', 
      },
      {
        test: /\.scss$/,
        use: ['style-loader', 'css-loader', 'sass-loader']
      },
      {
        test: /\.less$/,
        use: ['style-loader', 'css-loader', 'less-loader']
      },
  {
        test: /\.ts$/,            // обробка файлів TypeScript
        exclude: /node_modules/,  // не обробляємо node_modules
        use: {
          loader: 'babel-loader', // використовуємо Babel для компіляції
          options: {
            presets: [
              '@babel/preset-env',        // ES6+ -> сумісний JS
              '@babel/preset-typescript' // підтримка TypeScript
            ]
          }
        }
      }, 
    ],
  },
  plugins: [
    new CleanWebpackPlugin(),
    new HTMLWebpackPlugin({ template: './src/index.html' }),
    new EslintWebpackPlugin({
      extensions: ['js', 'ts'], // Визначаємо розширення файлів для перевірки
      fix: true,
    }),
new BundleAnalyzerPlugin({
 analyzerMode: 'static', 
openAnalyzer: true,     
 reportFilename: 'bundle-report.html'
}),
  ],
  optimization: {
    splitChunks: { chunks: 'all' },
  },

  devServer: {
  static: {
    directory: path.join(__dirname, 'dist'),
  },
  compress: true,
  port: 8080,
  hot: true, 
  open: true, 
},
};

