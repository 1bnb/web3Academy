import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-md border-b border-purple-500/20">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-snow-500">
            Web3 Academy
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-200 hover:text-primary-300 transition-colors">
              首页
            </Link>
            <Link href="/courses" className="text-gray-200 hover:text-primary-300 transition-colors">
              课程
            </Link>
            <Link href="/about" className="text-gray-200 hover:text-primary-300 transition-colors">
              关于我们
            </Link>
            <Link href="/contact" className="text-gray-200 hover:text-primary-300 transition-colors">
              联系我们
            </Link>
            <Link href="/courses" className="btn-primary text-sm">
              开始学习
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-gray-200 hover:text-primary-300 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  )
}

