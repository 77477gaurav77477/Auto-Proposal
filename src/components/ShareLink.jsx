function ShareLink() {
  const shareUrl = window.location.origin; // Base URL for sharing; add ?ref= for tracking if needed
  const shareText =
    "Check out this AI tool for generating winning Upwork proposals in 30 seconds!";

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-gray-600">
        Share this with 2 friends to help us grow:
      </p>
      <div className="flex gap-4">
        <a
          href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(
            shareUrl
          )}&text=${encodeURIComponent(shareText)}`}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
          target="_blank"
          rel="noopener noreferrer"
        >
          Share on X
        </a>
        {/* Optional: Add more share options */}
        <a
          href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
            shareText + " " + shareUrl
          )}`}
          className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
          target="_blank"
          rel="noopener noreferrer"
        >
          Share on WhatsApp
        </a>
      </div>
    </div>
  );
}

export default ShareLink;
