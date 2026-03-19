export interface TimelineEvent {
  id: string
  year: number
  date: string
  title: string
  description: string
  category: 'product' | 'marketing' | 'corporate' | 'cultural' | 'mascot'
  side: 'left' | 'right'
  imageUrl?: string
  sourceUrl?: string
  color: string
}

export const timelineEvents: TimelineEvent[] = [
  {
    id: 'birth-of-cheetos',
    year: 1948,
    date: '1948',
    title: 'The Birth of Cheetos',
    description: 'Charles Elmer Doolin, creator of Fritos, invents the original Cheetos (originally "Chee-tos" with hyphen). National distribution begins across the United States.',
    category: 'product',
    side: 'left',
    color: '#FF8C00',
    sourceUrl: 'https://www.fritolay.com/brands/cheetos'
  },
  {
    id: 'frito-lay-merger',
    year: 1961,
    date: '1961',
    title: 'Frito-Lay Formation',
    description: 'The Frito Company merges with H.W. Lay & Company to form Frito-Lay, Inc. Cheetos\' initial success was a contributing factor to this major merger.',
    category: 'corporate',
    side: 'right',
    color: '#FFD700',
    sourceUrl: 'https://www.pepsico.com/our-company/our-history'
  },
  {
    id: 'pepsico-formation',
    year: 1965,
    date: '1965',
    title: 'PepsiCo Era Begins',
    description: 'Frito-Lay merges with Pepsi-Cola Company to form PepsiCo, Inc. This merger sets the foundation for global expansion of the Cheetos brand.',
    category: 'corporate',
    side: 'left',
    color: '#FF4500',
    sourceUrl: 'https://www.pepsico.com'
  },
  {
    id: 'cheetos-puffs-launch',
    year: 1971,
    date: '1971',
    title: 'Cheetos Puffs Introduction',
    description: 'After 23 years, the first major product line extension launches with Cheetos Puffs. The original Cheetos Mouse mascot debuts with "Cheese that goes crunch" tagline.',
    category: 'product',
    side: 'right',
    color: '#FF8C00',
    sourceUrl: 'https://www.fritolay.com'
  },
  {
    id: 'international-expansion',
    year: 1976,
    date: '1976',
    title: 'International Expansion',
    description: 'Cheetos enters the Brazilian market, marking the beginning of global distribution strategy that would eventually reach 36+ countries.',
    category: 'corporate',
    side: 'left',
    color: '#FFD700'
  },
  {
    id: 'chester-cheetah-creation',
    year: 1985,
    date: '1985',
    title: 'Chester Cheetah Conceived',
    description: 'Brad Morgan at DDB Needham agency develops the Chester Cheetah concept, setting the stage for one of the most iconic snack mascots in history.',
    category: 'mascot',
    side: 'right',
    color: '#FF6347',
    sourceUrl: 'https://www.campaignlive.com'
  },
  {
    id: 'chester-cheetah-debut',
    year: 1986,
    date: '1986',
    title: 'Chester Cheetah Debuts',
    description: 'Chester Cheetah makes his television debut with "It ain\'t easy bein\' cheesy" slogan. Original 24-frame animation by Richard Williams brings the character to life.',
    category: 'marketing',
    side: 'left',
    color: '#FF4500',
    sourceUrl: 'https://www.adage.com'
  },
  {
    id: 'flamin-hot-launch',
    year: 1990,
    date: '1990',
    title: 'Flamin\' Hot Revolution',
    description: 'Flamin\' Hot Cheetos launches after 1989 development, eventually becoming a $1+ billion annual sales phenomenon and cultural icon.',
    category: 'product',
    side: 'right',
    color: '#DC143C',
    sourceUrl: 'https://www.latimes.com/business/la-fi-flamin-hot-cheetos-20180517-story.html'
  },
  {
    id: 'chester-video-games',
    year: 1992,
    date: '1992',
    title: 'Gaming Era',
    description: 'Chester Cheetah video game "Too Cool to Fool" releases for Sega Genesis and Super NES, followed by "Wild Wild Quest" in 1993.',
    category: 'cultural',
    side: 'left',
    color: '#9932CC'
  },
  {
    id: 'china-manufacturing',
    year: 1994,
    date: '1994',
    title: 'China Market Entry',
    description: 'Cheetos becomes the first American snack brand manufactured in China, adapting flavors for local tastes including cassava-based varieties.',
    category: 'corporate',
    side: 'right',
    color: '#FFD700'
  },
  {
    id: 'dangerously-cheesy',
    year: 1997,
    date: '1997',
    title: 'Dangerously Cheesy Era',
    description: 'Major brand transformation as Chester becomes a "mischievous risk-taker" with the iconic "Dangerously cheesy!" slogan that continues today.',
    category: 'marketing',
    side: 'left',
    color: '#FF4500',
    sourceUrl: 'https://www.adweek.com'
  },
  {
    id: 'cgi-chester',
    year: 2003,
    date: '2003',
    title: 'Digital Transformation',
    description: 'Chester Cheetah becomes computer-generated character in US markets while maintaining traditional animation internationally.',
    category: 'mascot',
    side: 'right',
    color: '#FF6347'
  },
  {
    id: 'baked-cheetos',
    year: 2004,
    date: '2004',
    title: 'Baked Varieties Launch',
    description: 'Introduction of Baked Cheetos varieties responds to growing health consciousness while maintaining the iconic Cheetos taste.',
    category: 'product',
    side: 'left',
    color: '#FF8C00'
  },
  {
    id: 'orange-underground',
    year: 2008,
    date: '2008',
    title: 'Digital Revolution',
    description: 'Launch of OrangeUnderground.com featuring photorealistic CGI Chester marks shift toward adult demographics and digital marketing.',
    category: 'marketing',
    side: 'right',
    color: '#FF4500'
  },
  {
    id: 'market-dominance',
    year: 2010,
    date: '2010',
    title: 'Market Leadership',
    description: 'Cheetos achieves #1 selling cheese puff brand status in US with $4 billion worldwide annual sales, ranking as 11th-largest PepsiCo brand.',
    category: 'corporate',
    side: 'left',
    color: '#FFD700'
  },
  {
    id: 'sweetos-limited',
    year: 2015,
    date: '2015',
    title: 'Sweet Innovation',
    description: 'Limited edition Sweetos (cinnamon sugar flavor) releases, showing Cheetos\' willingness to experiment beyond traditional cheese flavors.',
    category: 'product',
    side: 'right',
    color: '#DDA0DD'
  },
  {
    id: 'hot-cheeto-girl',
    year: 2019,
    date: '2019-2020',
    title: 'Hot Cheeto Girl Phenomenon',
    description: 'The "Hot Cheeto Girl" aesthetic becomes viral on TikTok with 2.9M+ posts, representing urban working-class femininity and sparking cultural conversations.',
    category: 'cultural',
    side: 'left',
    color: '#DC143C',
    sourceUrl: 'https://www.teenvogue.com/story/hot-cheeto-girl-trend-explained'
  },
  {
    id: 'mc-hammer-super-bowl',
    year: 2020,
    date: '2020',
    title: 'Super Bowl Spectacle',
    description: '"It\'s a Cheetos Thing" campaign launches with MC Hammer Super Bowl commercial reviving "Can\'t Touch This" for the orange finger experience.',
    category: 'marketing',
    side: 'right',
    color: '#FF4500',
    sourceUrl: 'https://www.youtube.com/watch?v=AkW-EAoB82E'
  },
  {
    id: 'cheetos-popcorn',
    year: 2020,
    date: '2020',
    title: 'Popcorn Innovation',
    description: 'Cheetos Popcorn launches, expanding beyond traditional puff and crunchy formats to capture the growing better-for-you snack segment.',
    category: 'product',
    side: 'left',
    color: '#FF8C00'
  },
  {
    id: 'it-wasnt-me-campaign',
    year: 2021,
    date: '2021',
    title: 'Celebrity Power Trio',
    description: '"It Wasn\'t Me" Super Bowl ad features Mila Kunis, Ashton Kutcher, and Shaggy, combining nostalgia with Cheetos\' mischievous brand personality.',
    category: 'marketing',
    side: 'right',
    color: '#FF4500',
    sourceUrl: 'https://www.youtube.com/watch?v=uyOVOtNLwFE'
  },
  {
    id: 'megan-thee-stallion',
    year: 2023,
    date: '2023',
    title: 'Flamin\' Hot University',
    description: 'Megan Thee Stallion collaboration for Flamin\' Hot University campaign demonstrates Cheetos\' continued relevance in hip-hop culture.',
    category: 'marketing',
    side: 'left',
    color: '#DC143C',
    sourceUrl: 'https://www.pepsico.com/news/press-release/megan-thee-stallion-teaches-course-at-cheetos-flamin-hot-university'
  },
  {
    id: 'nba-partnership',
    year: 2024,
    date: '2024',
    title: 'Sports Marketing',
    description: '"Other Hand" campaign with NBA player Jamal Murray showcases how Cheetos fits into modern sports culture and gaming lifestyle.',
    category: 'marketing',
    side: 'right',
    color: '#FF4500'
  },
  {
    id: 'wednesday-netflix',
    year: 2025,
    date: '2025',
    title: 'Wednesday Partnership',
    description: 'Netflix "Wednesday" partnership featuring Thing character demonstrates Cheetos\' ability to tap into pop culture phenomena with Flamin\' Hot Fiery Skulls.',
    category: 'cultural',
    side: 'left',
    color: '#8B0000',
    sourceUrl: 'https://variety.com/2024/film/news/cheetos-wednesday-netflix-thing-hand-1236203847/'
  }
]