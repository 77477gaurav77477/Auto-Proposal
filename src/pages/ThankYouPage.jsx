import ShareLink from '../components/ShareLink';

function ThankYouPage() {
  return (
    <div className="container mx-auto px-4 py-12 text-center">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
        Thanks! You’re on the waitlist.
      </h1>
      <p className="text-lg text-gray-600 mb-6">
        We’ll notify you when our AI-powered Upwork proposal tool is ready. Spread the word to get early access perks!
      </p>
      <ShareLink />
    </div>
  );
}

export default ThankYouPage;