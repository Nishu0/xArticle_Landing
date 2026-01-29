import Image from "next/image";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-black text-[#e7e9ea]">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-4xl mx-auto">
        <Image 
          src="/logo.png" 
          alt="XArticles" 
          width={32} 
          height={32}
          className="rounded"
        />
        <div className="flex items-center gap-6 text-sm text-[#71767b]">
          <a href="#features" className="hover:text-white">features</a>
          <a href="/privacy" className="hover:text-white">privacy</a>
          <a href="https://x.com/itsnishu" target="_blank" rel="noopener noreferrer" className="hover:text-white">x</a>
        </div>
      </nav>

      {/* Hero */}
      <main className="px-8 py-16 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">x articles</h1>
        <p className="text-[#71767b] text-lg mb-8">
          never lose track of your reading on x. everything stored locally.
        </p>
        
        <div className="flex gap-4 mb-16">
          <button 
            disabled
            className="bg-[#71767b] text-black px-6 py-3 rounded font-medium cursor-not-allowed opacity-70 relative group"
            title="coming soon follow itsnishu for notification"
          >
            add to chrome
            <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 bg-[#1d1d1d] text-[#71767b] text-xs px-3 py-2 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
              coming soon follow itsnishu for notification
            </span>
          </button>
          <a 
            href="#features" 
            className="border border-[#2f3336] px-6 py-3 rounded font-medium hover:border-[#71767b] transition-colors"
          >
            see features
          </a>
        </div>

        {/* Infinite Scrolling Preview */}
        <style>{`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .marquee-track {
            animation: marquee 25s linear infinite;
          }
        `}</style>
        <div className="mb-24 overflow-hidden">
          <div className="flex gap-8 marquee-track" style={{ width: 'max-content' }}>
            {/* First set of images */}
            <Image
              src="/live tracking.png"
              alt="Live Tracking"
              width={320}
              height={400}
              className="rounded-lg border border-[#2f3336] flex-shrink-0"
            />
            <Image
              src="/discover.png"
              alt="Discover"
              width={320}
              height={400}
              className="rounded-lg border border-[#2f3336] flex-shrink-0"
            />
            <Image
              src="/inspiration.png"
              alt="Inspiration"
              width={320}
              height={400}
              className="rounded-lg border border-[#2f3336] flex-shrink-0"
            />
            <Image
              src="/setting.png"
              alt="Settings"
              width={320}
              height={400}
              className="rounded-lg border border-[#2f3336] flex-shrink-0"
            />
            {/* Duplicate set for seamless loop */}
            <Image
              src="/live tracking.png"
              alt="Live Tracking"
              width={320}
              height={400}
              className="rounded-lg border border-[#2f3336] flex-shrink-0"
            />
            <Image
              src="/discover.png"
              alt="Discover"
              width={320}
              height={400}
              className="rounded-lg border border-[#2f3336] flex-shrink-0"
            />
            <Image
              src="/inspiration.png"
              alt="Inspiration"
              width={320}
              height={400}
              className="rounded-lg border border-[#2f3336] flex-shrink-0"
            />
            <Image
              src="/setting.png"
              alt="Settings"
              width={320}
              height={400}
              className="rounded-lg border border-[#2f3336] flex-shrink-0"
            />
          </div>
        </div>

        {/* Features Section */}
        <section id="features" className="mb-24">
          <h2 className="text-2xl font-bold mb-6">what you get</h2>
          
          <div className="space-y-8 text-[#d9d9d9]">
            <div>
              <h3 className="font-bold text-white mb-2">track your reading</h3>
              <p className="text-[#71767b]">
                see live progress on every x article you read. know exactly where you left off. 
                switch between pending and finished articles.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-white mb-2">discover new content</h3>
              <p className="text-[#71767b]">
                find the latest articles from across x. never miss trending discussions 
                from writers you haven't discovered yet.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-white mb-2">follow your inspirations</h3>
              <p className="text-[#71767b]">
                add up to 3 favorite authors. get notified when they publish something new. 
                check for new articles with one click.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-white mb-2">your data, your control</h3>
              <p className="text-[#71767b]">
                everything is stored locally in your chrome browser. no servers. no accounts. 
                no tracking. complete privacy.
              </p>
            </div>
          </div>
        </section>

        {/* Divider */}
        <hr className="border-[#2f3336] mb-24" />

        {/* Privacy Section */}
        <section id="privacy" className="mb-24">
          <h2 className="text-xl font-bold mb-6">we don't store anything</h2>
          
          <div className="space-y-4 text-[#71767b]">
            <p>
              here's the thing. most extensions send your data to servers. track what you read. 
              build profiles. sell insights.
            </p>
            
            <p>
              we don't do any of that.
            </p>
            
            <p>
              x articles runs entirely in your browser. your reading history, your progress, 
              your favorite authors—all of it stays on your device. we literally cannot see 
              what you're reading even if we wanted to.
            </p>
            
            <p className="text-white font-medium">
              your reading habits are yours alone.
            </p>
          </div>
        </section>

        {/* Divider */}
        <hr className="border-[#2f3336] mb-24" />

        {/* CTA */}
        <section className="mb-24">
          <p className="text-[#71767b] mb-6">
            stop losing articles in your bookmarks. start reading smarter.
          </p>
          
          <button 
            disabled
            className="bg-[#71767b] text-black px-6 py-3 rounded font-medium cursor-not-allowed opacity-70 relative group"
            title="coming soon follow itsnishu for notification"
          >
            add to chrome
            <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 bg-[#1d1d1d] text-[#71767b] text-xs px-3 py-2 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
              coming soon follow itsnishu for notification
            </span>
          </button>
        </section>
      </main>

      {/* Footer */}
      <footer className="px-8 py-12 border-t border-[#2f3336]">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#71767b] text-sm">
            <Image 
              src="/logo.png" 
              alt="XArticles" 
              width={20} 
              height={20}
              className="rounded"
            />
            <span>x articles</span>
          </div>
          <p className="text-[#71767b] text-sm">
            inspired by{" "}
            <a 
              href="https://x.com/0xratnakar" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white hover:underline"
            >
              0xratnakar
            </a>
            {" "}· built by{" "}
            <a 
              href="https://x.com/itsnishu" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white hover:underline"
            >
              itsnishu
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}