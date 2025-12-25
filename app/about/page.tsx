export default function AboutPage() {
  return (
    <div className="pt-20 md:pt-32 pb-16">
      <div className="container-custom">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-12 text-white">
          关于我们
        </h1>
        <div className="max-w-4xl mx-auto space-y-8">
          <section className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-4 text-white">我们的使命</h2>
            <p className="text-gray-300 leading-relaxed">
              Web3 培训学院致力于为全球学习者提供最专业、最前沿的区块链与 Web3 技术教育。
              我们相信，通过系统化的学习和实践，每个人都能掌握这项改变世界的技术。
            </p>
          </section>

          <section className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-4 text-white">我们的优势</h2>
            <ul className="space-y-4 text-gray-300">
              <li className="flex items-start">
                <span className="text-primary-400 mr-2">✓</span>
                <span>由行业专家和资深开发者组成的教学团队</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-400 mr-2">✓</span>
                <span>理论与实践相结合的教学方法</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-400 mr-2">✓</span>
                <span>丰富的实战项目和案例研究</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-400 mr-2">✓</span>
                <span>活跃的学习社区和持续支持</span>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}

