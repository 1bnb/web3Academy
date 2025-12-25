/**
 * 联系我们页面
 */
export default function ContactPage() {
  return (
    <div className="pt-20 md:pt-32 pb-16">
      <div className="container-custom">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-12 text-white">
          联系我们
        </h1>
        <div className="max-w-2xl mx-auto">
          <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 space-y-6 shadow-2xl shadow-black/50">
            <div>
              <h2 className="text-xl font-semibold mb-2 text-white">邮箱</h2>
              <p className="text-gray-300">contact@web3academy.com</p>
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-2 text-white">电话</h2>
              <p className="text-gray-300">+86 400-123-4567</p>
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-2 text-white">工作时间</h2>
              <p className="text-gray-300">周一至周五：9:00 - 18:00</p>
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-4 text-white">留言</h2>
              <form className="space-y-4">
                <div>
                  <input
                    type="text"
                    placeholder="您的姓名"
                    className="w-full px-4 py-2 bg-white/10 border border-purple-500/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-primary-500"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="您的邮箱"
                    className="w-full px-4 py-2 bg-white/10 border border-purple-500/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-primary-500"
                  />
                </div>
                <div>
                  <textarea
                    rows={5}
                    placeholder="您的留言"
                    className="w-full px-4 py-2 bg-white/10 border border-purple-500/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-primary-500"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-primary w-full"
                >
                  发送留言
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

