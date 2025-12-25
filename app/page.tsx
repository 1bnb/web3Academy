import Link from 'next/link'
import Image from 'next/image'

/**
 * 首页组件
 * @returns {JSX.Element} 首页
 */
export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="pt-20 md:pt-32 relative overflow-hidden">
        <div className="container-custom relative z-10">
          <div className="max-w-full mx-auto text-center">
            <div className="bg-black/30 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl shadow-black/50">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gradient-primary">
                开启您的 Web3 学习之旅
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-gray-200">
                专业的区块链与 Web3 技术培训，从零基础到高级开发，助您掌握前沿技术
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/courses" className="btn-secondary bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20">
                  浏览课程
                </Link>
                <Link href="/about" className="btn-secondary border-white/30 text-white hover:bg-white/10">
                  了解更多
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
            为什么选择我们
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-lg bg-white/5 backdrop-blur-sm border border-purple-500/20 hover:bg-white/10 transition-all">
              <div className="rotating-ring mx-auto mb-4">
                <svg className="w-8 h-8 text-snow-500 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">专业课程</h3>
              <p className="text-gray-300">
                由行业专家精心设计，涵盖区块链、智能合约、DeFi、NFT 等核心领域
              </p>
            </div>
            <div className="text-center p-6 rounded-lg bg-white/5 backdrop-blur-sm border border-purple-500/20 hover:bg-white/10 transition-all">
              <div className="rotating-ring mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">实践项目</h3>
              <p className="text-gray-300">
                通过真实项目实战，将理论知识转化为实际开发能力
              </p>
            </div>
            <div className="text-center p-6 rounded-lg bg-white/5 backdrop-blur-sm border border-purple-500/20 hover:bg-white/10 transition-all">
              <div className="rotating-ring mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">社区支持</h3>
              <p className="text-gray-300">
                加入活跃的学习社区，与导师和同学交流，共同成长
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="py-16 md:py-24">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">热门课程</h2>
            <p className="text-gray-300 text-lg">选择适合您的课程，开始学习之旅</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: '区块链基础',
                description: '从零开始学习区块链原理、共识机制、加密学基础等核心概念',
                duration: '8 周',
                level: '初级',
                image: '/images/blockchain.png',
              },
              {
                title: '智能合约开发',
                description: '深入学习 Solidity 语言，掌握以太坊智能合约的开发与部署',
                duration: '12 周',
                level: '中级',
                image: '/images/contract.png',
              },
              {
                title: 'DeFi 协议开发',
                description: '学习去中心化金融协议的设计与实现，包括 DEX、借贷等',
                duration: '10 周',
                level: '高级',
                image: '/images/defi.png',
              },
              {
                title: 'NFT 技术实战',
                description: 'NFT 标准、市场开发、元数据管理等完整 NFT 生态技术',
                duration: '6 周',
                level: '中级',
                image: '/images/nft.png',
              },
              {
                title: 'Web3 前端开发',
                description: '使用 React、Ethers.js 等工具开发 Web3 应用前端',
                duration: '8 周',
                level: '中级',
                image: '/images/frontend.png',
              },
              {
                title: '区块链安全',
                description: '智能合约安全审计、常见漏洞分析与防护措施',
                duration: '6 周',
                level: '高级',
                image: '/images/security.png',
              },
            ].map((course, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-lg hover:bg-white/10 hover:border-purple-500/40 transition-all overflow-hidden"
              >
                <div className="relative h-48 w-full">
                  <Image
                    src={course.image}
                    alt={course.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-semibold text-white">{course.title}</h3>
                    <span className="text-xs bg-primary-500/30 text-primary-200 px-2 py-1 rounded backdrop-blur-sm">
                      {course.level}
                    </span>
                  </div>
                  <p className="text-gray-300 mb-4">{course.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-400">⏱ {course.duration}</span>
                    <Link href="/courses" className="text-primary-300 hover:text-primary-200 font-semibold">
                      了解更多 →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/courses" className="btn-secondary bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20">
              查看所有课程
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 relative overflow-hidden">
        <div className="container-custom text-center relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              准备好开始您的 Web3 之旅了吗？
            </h2>
            <p className="text-xl mb-8 text-gray-200">
              立即加入我们，与数千名学员一起学习前沿技术
            </p>
            <Link href="/courses" className="btn-secondary bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20">
              立即开始学习
            </Link>
        </div>
      </section>
    </div>
  )
}

