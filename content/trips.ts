// EDIT THIS FILE to add or change past trips. Keep each trip inside { } and end it with a comma.
// Photos go in public/images/ and are referenced as '/images/your-photo.jpg'.
// Use curly apostrophes (’) inside text, or the page will break.

export type Trip = {
  slug: string;          // used in the web address: /trips/norway
  title: string;         // big title
  place: string;         // short place line
  date?: string;         // optional, e.g. 'JANUARY 2026'. Leave out if unsure.
  summary: string;       // one or two sentences on the card
  cover?: string;        // main photo (leave out for a plain colored card)
  coverPosition?: string; // optional, e.g. 'left bottom' to choose which part of the photo shows on the card
  intro?: string;        // opening paragraph on the trip page
  sections?: { heading?: string; text: string }[]; // the story, in order
  photos?: { src: string; alt: string }[];
  // Short clips in public/videos/ use src. Long videos go on YouTube (Unlisted); paste just the video ID as youtube.
  // featured: true shows the video right under the title and starts it playing (muted) when the page opens.
  // src can also be a full web address of a video you host yourself.
  videos?: { src?: string; youtube?: string; poster?: string; caption?: string; featured?: boolean }[];
  hidden?: boolean;      // true = not shown on the site yet
};

export const trips: Trip[] = [
  {
    slug: 'italy',
    title: 'Italy',
    place: 'Italy · Local church ministry and evangelism',
    date: 'JULY 2026',
    summary: 'Healings and salvations in the plazas of Italy, working side by side with the local church.',
    cover: '/images/italy-galleria.jpg',
    intro: 'We saw so many healings and salvations in Italy while partnering with the local church. One conversation I will never forget:',
    sections: [
      { heading: 'Daniel and his friends', text: 'After sharing the gospel through a speaker in a plaza, I ended up in a conversation with a guy named Daniel and his two Muslim friends. We shared the gospel with them, and then we asked Daniel if he needed healing for anything. His back and his calf had been hurting for the last few days.' },
      { text: 'So we asked his Muslim friend to put his hand on Daniel’s back and pray to Jesus, as God, for healing. Daniel was healed on the spot, and he started freaking out!' },
      { text: 'Then we prayed for his friends too, and got all of them connected with the local church we were partnering with.' }
    ],
    photos: [
      { src: '/images/italy-team-selfie.jpg', alt: 'A big group selfie with the team and the local church family' },
      { src: '/images/italy-galleria.jpg', alt: 'Walking through a grand historic shopping gallery in Italy' },
      { src: '/images/italy-plaza-night.jpg', alt: 'A plaza at night, where we shared the gospel through a speaker' },
      { src: '/images/italy-prayer.jpg', alt: 'Praying in a circle, holding hands in a park' },
      { src: '/images/italy-bus.jpg', alt: 'Smiling teammates on the bus' }
    ]
  },
  {
    slug: 'brazil-2026',
    title: 'Brazil',
    place: 'Brazil · Boa Vista · Home-to-home evangelism, kids and soccer ministry',
    date: 'MAY 2026',
    summary: 'Door to door in Boa Vista, soccer with the kids, and night services where we saw breakthrough and the joy of the Lord.',
    cover: '/images/brazil-prayer-circle.jpg',
    intro: 'We went to Boa Vista, a community the neighboring communities knew as the second most violent. But they treated us with so much love and were so welcoming.',
    sections: [
      { heading: 'Door to door', text: 'We got to go to all the houses in their community and share the gospel. We saw children say they heard the voice of God telling them He would break off addiction to alcohol in their families.' },
      { heading: 'Fathers and families', text: 'Almost all the families in that community didn’t have their fathers involved in their lives, or their fathers had left. Pray for these children and for the fathers.' },
      { heading: 'Soccer, a science fair, and night services', text: 'We played soccer with the kids and went to their science fair. Then we put on night services for the community, where we saw breakthrough and the joy of the Lord fill all their hearts.' }
    ],
    photos: [
      { src: '/images/brazil-porch-group.jpg', alt: 'The team with new friends on a green wooden porch in the Amazon' },
      { src: '/images/brazil-conversation.jpg', alt: 'Sharing the gospel in a conversation under the trees' },
      { src: '/images/brazil-prayer-circle.jpg', alt: 'Praying together in a circle with local believers' },
      { src: '/images/brazil-team-selfie.jpg', alt: 'A team selfie on the porch with local friends' },
      { src: '/images/brazil-boat-team.jpg', alt: 'The whole team together on the boat, with hammocks overhead' },
      { src: '/images/brazil-night-group.jpg', alt: 'An evening gathering with the team and the community' }
    ],
    videos: [
      { youtube: '2uijMjQ7KbM', caption: 'Brazil recap', featured: true },
      { src: '/videos/brazil-night-1.mp4', poster: '/videos/brazil-night-1.jpg', caption: 'Worship and dancing together at night' },
      { src: '/videos/brazil-night-2.mp4', poster: '/videos/brazil-night-2.jpg', caption: 'Celebrating with the kids' },
      { src: '/videos/brazil-night-3.mp4', poster: '/videos/brazil-night-3.jpg', caption: 'The whole community joining in' }
    ]
  },
  {
    slug: 'norway',
    title: 'Norway',
    place: 'Norway · Local church ministry, worship, evangelism',
    date: 'MARCH 2026',
    summary: 'A week of laughter, tears, and conversations: a mix of practical work, evangelism, and worship ministry alongside YWAM.',
    cover: '/images/norway-snow.jpg',
    intro: 'It is unexplainable the things we have seen God do and is continuing to do in Norway. Our hearts are filled with laughter and tears from the many conversations we had. This trip was a beautiful mix of practical, to evangelism, to worship ministry. A few things I encountered and learned throughout this week:',
    sections: [
      { heading: '1. JohnAxel', text: 'This man blessed my heart. Even in the midst of a stutter he had since he was 10 years old, he never stopped praising the Lord. When he sang praises, he had no stutter. What a privilege it is to know that our God inhabits our praises. That nothing can stop us from giving Him the glory. The songs we sang with JohnAxel was “Jesus the Christ, The Son of God” which he made up and “Jesus loves me this I know, for the Bible tells me so”. He has encouraged me to always be in awareness of who our God is, to always give Him praise, and that nothing can stop us from giving God the glory at all times. Praise the Lamb!' },
      { heading: '2. Fix your eyes on the cross and the throne of grace', text: 'Christ crucified should always bring you to tears, and the throne of grace should make you fall to your knees in adoration of our King Jesus the Christ. There is countless testimonies from this trip where we were clearly being attacked by the enemy. But the Lord conquered death and the grave and now sits at the right hand of the Father. Fix your eyes upon Jesus! He is our strength and our everything.' },
      { heading: '3. “I need you Lord.”', text: 'One thing I constantly wrote every morning while journaling was, “I need you Lord.” Our daily bread that rids us of pride and humbles us.' },
      { heading: '4. From my journal', text: '“I’m just a common man with common thoughts and I have only one thing to say, I love the Lamb who was slain for me and He loves me. Jesus is the answer Joey!!! At all times. He is your everything so lean on Him.”' },
      { heading: '5. Jesus loves Norway and so do I 🇳🇴', text: '' },
      { text: 'To Sondrae and Anika and all the YWAM staff. You guys have loved us and cared for us so well. It was an honor to serve along side you all and my life will forever be marked by this trip. Lift them up in prayer as the burden is heavy in Norway.' },
      { text: 'Blessings.' }
    ],
    photos: [
      { src: '/images/norway-prayer.jpg', alt: 'The team kneeling in prayer inside a wooden church in Norway' },
      { src: '/images/norway-worship.jpg', alt: 'Worship team after leading a service, and singing on the street' },
      { src: '/images/norway-guitar.jpg', alt: 'Playing guitar and talking with people on a Norwegian street' },
      { src: '/images/norway-snow.jpg', alt: 'The team in the snow beside a Norwegian fjord' },
      { src: '/images/norway-barn.jpg', alt: 'Practical work in an old barn, a shared meal, and snowy streets' },
      { src: '/images/norway-team.jpg', alt: 'The work team inside the old barn giving a thumbs up' }
    ]
  },
  {
    slug: 'peru',
    title: 'Peru',
    place: 'Peru · Labor, relationships and prayer over Cusco',
    date: 'JULY 2025',
    summary: 'Restoring a missionary oral Bible seminary, building friendships with local young adults, and praying over the city of Cusco.',
    cover: '/images/peru-flag.jpg',
    intro: 'This trip was mainly labor work, serving the missionaries who live and work in Peru.',
    sections: [
      { heading: 'Restoring the seminary', text: 'We helped the missionaries restore their oral Bible seminary. That meant painting the walls, moving furniture, and whatever else needed doing.' },
      { heading: 'Dinner and testimonies', text: 'We also spent dinner with a youth and young adults group, building relationships and sharing our testimonies with them.' },
      { heading: 'Praying over the city', text: 'We got to pray over the city in a plaza that overlooked Cusco.' }
    ],
    photos: [
      { src: '/images/peru-preaching.jpg', alt: 'Sharing in a small group in Peru' }
    ],
    videos: [
      { youtube: 'ik0abvheQqc', caption: 'Peru recap', featured: true },
      { src: '/videos/peru-2.mp4', poster: '/videos/peru-2.jpg', caption: 'Painting the big gate' },
      { src: '/videos/peru-3.mp4', poster: '/videos/peru-3.jpg', caption: 'Rolling fresh paint on the walls' },
      { src: '/videos/peru-4.mp4', poster: '/videos/peru-4.jpg', caption: 'Painting together, floor to ceiling' },
      { src: '/videos/peru-1.mp4', poster: '/videos/peru-1.jpg', caption: 'A well-earned break' }
    ]
  },
  {
    slug: 'el-salvador',
    title: 'El Salvador',
    place: 'El Salvador · Schools and community ministry',
    date: 'FEBRUARY 2024',
    summary: 'Four schools a day with dances, skits and Bible stories, plus an event for the kids in the community parks.',
    cover: '/images/el-salvador-team.jpg',
    intro: 'We went to four schools a day, putting on dances, skits and Bible stories, then leading small groups and prayer with the children.',
    sections: [
      { heading: 'In the community', text: 'We also went into the community parks and put together an event for the kids there.' },
      { heading: 'Sharing our stories', text: 'It was amazing to share the gospel and our testimonies with the kids, and to spend time with them at their schools.' }
    ],
    photos: [
      { src: '/images/school-worship.jpg', alt: 'Team leading worship and ministry at a school in El Salvador' },
      { src: '/images/hero.jpg', alt: 'The team clapping and cheering at a community gathering on a neighborhood court' },
      { src: '/images/el-salvador-worship.jpg', alt: 'Worship and dancing together with kids indoors' }
    ]
  }
];

export const visibleTrips = trips.filter(t => !t.hidden);
