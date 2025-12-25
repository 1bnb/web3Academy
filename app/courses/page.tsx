import Link from 'next/link'
import Image from 'next/image'

export default function CoursesPage() {
  return (
    <div className="pt-20 md:pt-32 pb-16">
      <div className="container-custom">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-12 text-white">
          所有课程
        </h1>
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
      </div>
    </div>
  )
}

