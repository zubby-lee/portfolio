// Assets are imported so Vite can bundle them and hash their file names.
import ebookImg from '../assets/images/ebook.jpg'
import travelImg from '../assets/images/travel-agency.png'
import blogImg from '../assets/images/blogg.jpg'
import havilahImg from '../assets/images/havilah.jpg'
import podcastVideo from '../assets/videos/business-battles-podcast.mp4'
import sentimentImg from '../assets/images/sent-anlys.jpg'
import sentimentPdf from '../assets/documents/Moniepoint_Sentiment_Analysis.pdf'
import mamaputImg from '../assets/images/mamaput.jpg'
import microfinanceImg from '../assets/images/microfinance.jpg'
import translatedImg from '../assets/images/translated.jpg'

// A project has either `image` or `video`. `sourceUrl` is optional.
export const projects = [
  {
    title: 'Emotional Intelligence E-book',
    image: ebookImg,
    alt: 'Emotional Intelligence E-book cover',
    width: 800,
    height: 1000,
    description:
      "Written to inspire personal and professional growth, this e-book helps professionals strengthen emotional intelligence, improve communication, build resilience, and thrive in today's workplace.",
    tech: 'AI / NLP Engines',
    liveUrl: 'https://selar.com/k40qc3789n',
  },
  {
    title: 'Travel Agency - Website',
    image: travelImg,
    alt: 'Travel Agency website',
    description:
      'I lead a team that built a responsive website for a travel agency to showcase their services and packages.',
    tech: 'HTML, CSS, JavaScript',
    liveUrl: 'https://chinenye997.github.io/travel-agency-website/',
    sourceUrl: 'https://github.com/chinenye997/travel-agency-website.git',
  },
  {
    title: 'Mind Velopers - Blog',
    image: blogImg,
    alt: 'Mind Velopers Blog',
    description:
      'Mind Meets Machine - This is where technology, psychology, business, artificial intelligence, and personal growth come together to help curious minds become exceptional creators.',
    tech: 'HTML, CSS, JavaScript',
    liveUrl: 'https://zubby-lee.github.io/mind-velopers-blog/',
    sourceUrl: 'https://github.com/zubby-lee/mind-velopers-blog.git',
  },
  {
    title: 'Havilah (in progress)',
    image: havilahImg,
    alt: 'Havilah hotel website',
    description:
      'This project is a modern website for a hotel, showcasing their services and offering customers the chance to book rooms, view amenities, and contact the hotel directly.',
    tech: 'HTML, Tailwind CSS, JavaScript, Node.js',
    liveUrl: 'https://zubby-lee.github.io/havilah/',
    sourceUrl: 'https://github.com/zubby-lee/havilah.git',
  },
  {
    title: 'Business Battles - Podcast',
    video: podcastVideo,
    alt: 'Business Battles podcast preview',
    description:
      'A podcast series exploring the challenges and opportunities in the business world.',
    tech: 'AI / NLP Engines, JavaScript',
    liveUrl: 'https://zubby-lee.github.io/business-battles-podcast/',
  },
  {
    title: 'Brand / Sentiment Analysis',
    image: sentimentImg,
    alt: 'Brand sentiment analysis project',
    description:
      'An NLP-driven review of 198 customer comments across app stores, social media and review platforms. Prepared: July 2026.',
    tech: 'AI / NLP Engines',
    liveUrl: sentimentPdf,
  },
  {
    title: 'MamaPutOnline - Website',
    image: mamaputImg,
    alt: 'MamaPutOnline restaurant website',
    description:
      'A restaurant website designed to showcase their menu, and provide an easy way for customers to place orders.',
    tech: 'HTML, CSS, JavaScript',
    liveUrl: 'https://zubby-lee.github.io/mama-put-online-task/',
    sourceUrl: 'https://github.com/zubby-lee/mama-put-online-task.git',
  },
  {
    title: 'TT-Pay - Website',
    image: microfinanceImg,
    alt: 'Microfinance institution website',
    description:
      'A modern website for a microfinance institution to showcase their services and facilitate online applications.',
    tech: 'HTML, CSS, JavaScript',
    liveUrl: 'https://zubby-lee.github.io/microfinance-website/',
    sourceUrl: 'https://github.com/zubby-lee/microfinance-website.git',
  },
  {
    title: 'NLP - Translation (Coming soon)',
    image: translatedImg,
    alt: 'NLP translation project',
    description: 'NLP Translation',
    tech: 'HTML, CSS, JavaScript',
    // Copied from the TT-Pay card in the original HTML - replace with the real links.
    liveUrl: 'https://zubby-lee.github.io/microfinance-website/',
    sourceUrl: 'https://github.com/zubby-lee/microfinance-website.git',
  },
]
