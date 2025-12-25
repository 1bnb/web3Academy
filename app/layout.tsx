import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'

export const metadata: Metadata = {
  title: 'Web3 培训学院 - 专业的区块链与 Web3 技术培训',
  description: '专业的区块链与 Web3 技术培训，从零基础到高级开发，助您掌握前沿技术',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <footer className="bg-black/40 backdrop-blur-md border-t border-purple-500/20 text-gray-300">
          <div className="container-custom py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <h3 className="text-white font-bold text-lg mb-4">Web3 培训学院</h3>
                <p className="text-sm">
                  专业的 Web3 技术教育平台，致力于培养下一代区块链和去中心化技术人才。
                </p>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-4">快速链接</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="#home" className="hover:text-primary-400 transition-colors">首页</a></li>
                  <li><a href="#courses" className="hover:text-primary-400 transition-colors">课程</a></li>
                  <li><a href="#about" className="hover:text-primary-400 transition-colors">关于我们</a></li>
                  <li><a href="#contact" className="hover:text-primary-400 transition-colors">联系我们</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-4">热门课程</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="#courses" className="hover:text-primary-400 transition-colors">区块链基础</a></li>
                  <li><a href="#courses" className="hover:text-primary-400 transition-colors">智能合约开发</a></li>
                  <li><a href="#courses" className="hover:text-primary-400 transition-colors">DeFi 协议</a></li>
                  <li><a href="#courses" className="hover:text-primary-400 transition-colors">NFT 技术</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-4">联系我们</h4>
                <ul className="space-y-2 text-sm">
                  <li>邮箱: contact@web3academy.com</li>
                  <li>电话: +86 400-123-4567</li>
                </ul>
              </div>
            </div>
            <div className="border-t border-purple-500/20 mt-8 pt-8 text-center text-sm">
              <p>&copy; 2026 Web3 培训学院. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}

