import Image from "next/image";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-black text-[#e7e9ea]">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-4xl mx-auto">
        <a href="/" className="flex items-center gap-3">
          <Image 
            src="/logo.png" 
            alt="XArticles" 
            width={32} 
            height={32}
            className="rounded"
          />
          <span className="text-xl font-bold">XArticles</span>
        </a>
      </nav>

      {/* Privacy Policy Content */}
      <main className="px-8 py-16 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
        <p className="text-[#71767b] mb-8">Last updated: January 29, 2026</p>

        <div className="space-y-8 text-[#d9d9d9]">
          <section>
            <h2 className="text-2xl font-bold mb-4 text-white">Overview</h2>
            <p className="text-[#71767b] leading-relaxed">
              XArticles is a Chrome extension that helps you track reading progress on X (Twitter) articles. 
              We are committed to protecting your privacy. This policy explains how we handle your data.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-white">Data Collection</h2>
            <p className="text-[#71767b] leading-relaxed mb-4">
              <strong className="text-white">We do not collect any personal data.</strong> All data is stored 
              locally on your device using Chrome's built-in storage API.
            </p>
            <p className="text-[#71767b] leading-relaxed">
              The extension stores the following data locally in your browser:
            </p>
            <ul className="list-disc list-inside text-[#71767b] mt-2 space-y-1">
              <li>Reading progress for X articles you visit (scroll position, percentage read)</li>
              <li>Article metadata (title, author, URL)</li>
              <li>List of authors you choose to follow for notifications</li>
              <li>Your notification preferences</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-white">Data Storage</h2>
            <p className="text-[#71767b] leading-relaxed">
              All data is stored locally in your Chrome browser using the Chrome Storage API. 
              Your data never leaves your device. We do not have servers that store user data.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-white">Third-Party Services</h2>
            <p className="text-[#71767b] leading-relaxed">
              The extension communicates with our backend API solely to fetch public Twitter/X user 
              profile information and article data. We do not log, store, or track any user requests 
              or browsing behavior on our servers.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-white">Data Sharing</h2>
            <p className="text-[#71767b] leading-relaxed">
              We do not sell, trade, or transfer your data to third parties. Since all data is stored 
              locally on your device, we have no access to it.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-white">Your Rights</h2>
            <p className="text-[#71767b] leading-relaxed">
              You have full control over your data. You can:
            </p>
            <ul className="list-disc list-inside text-[#71767b] mt-2 space-y-1">
              <li>View all stored data through the extension's Settings tab</li>
              <li>Delete all reading progress at any time using the "Clear All Data" button</li>
              <li>Remove the extension to delete all associated data</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-white">Permissions Used</h2>
            <ul className="list-disc list-inside text-[#71767b] space-y-2">
              <li><strong className="text-white">Storage:</strong> To save your reading progress locally in your browser</li>
              <li><strong className="text-white">Notifications:</strong> To notify you when followed authors publish new articles</li>
              <li><strong className="text-white">Alarms:</strong> To periodically check for new articles from followed authors</li>
              <li><strong className="text-white">Host permission (x.com, twitter.com):</strong> To track reading progress on X article pages</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-white">Changes to This Policy</h2>
            <p className="text-[#71767b] leading-relaxed">
              We may update this privacy policy from time to time. Any changes will be reflected on this page 
              with an updated "Last updated" date.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-white">Contact Us</h2>
            <p className="text-[#71767b] leading-relaxed">
              If you have any questions about this privacy policy or the extension, please contact us at:
            </p>
            <p className="text-white mt-2">
              <a href="mailto:itsthakkarnisarg@gmail.com" className="text-[#1d9bf0] hover:underline">
                itsthakkarnisarg@gmail.com
              </a>
            </p>
          </section>
        </div>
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
