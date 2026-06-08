import React from 'react';

export default function FloatingWhatsApp() {
  // Replace this with your client's actual WhatsApp number
  const phoneNumber = "8590029027"; 
  
  // The pre-filled message. %20 represents a space in URL encoding.
  const defaultMessage = "Hi, I saw your website and want to know more about your services.";
  
  // The official WhatsApp routing link
  const waLink = `https://wa.me/${phoneNumber}?text=${defaultMessage}`;

  return (
    <a
      href={waLink}
      target="_blank"
      rel="noopener noreferrer"
      // Tailwind classes for fixed positioning, Z-index, and the official WhatsApp Green
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg hover:bg-[#20b858] hover:scale-110 hover:shadow-xl transition-all duration-300"
      aria-label="Chat with us on WhatsApp"
    >
      {/* Official WhatsApp SVG Icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-8 h-8"
      >
        <path d="M12.031 0C5.383 0 0 5.383 0 12.031c0 2.128.552 4.195 1.603 6.012L.15 24l6.116-1.55c1.764.954 3.75 1.458 5.765 1.458 6.648 0 12.031-5.383 12.031-12.031S18.679 0 12.031 0zm0 21.936c-1.802 0-3.567-.485-5.116-1.405l-.367-.217-3.8.963 1.015-3.704-.238-.379c-1.01-1.607-1.543-3.46-1.543-5.361 0-5.565 4.529-10.093 10.093-10.093 5.565 0 10.094 4.528 10.094 10.093 0 5.564-4.529 10.093-10.094 10.093zm5.539-7.558c-.304-.152-1.796-.886-2.074-.987-.278-.101-.481-.152-.684.152-.203.304-.784.987-.961 1.189-.178.203-.356.228-.66.076-1.553-.78-2.673-1.442-3.69-3.2-.178-.304.174-.282.47-.87.076-.152.038-.278-.019-.38-.057-.101-.684-1.648-.936-2.256-.245-.591-.494-.51-.684-.52-.178-.01-.38-.01-.583-.01-.203 0-.532.076-.811.38-.279.304-1.064 1.039-1.064 2.534 0 1.495 1.09 2.939 1.242 3.142.152.203 2.143 3.27 5.188 4.536 1.956.81 2.457.761 3.37.634.912-.127 2.074-.847 2.378-1.664.304-.817.304-1.52.215-1.664-.088-.144-.316-.22-.62-.372z" />
      </svg>
    </a>
  );
}