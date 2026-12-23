/* ============================================================
   week.js: This Week's Readings
   This is the ONLY file that changes week to week.

   Each week, update:
   - dateRange and season (the liturgical week, for example
     "Fourth Week of Advent" or "First Week of Lent")
   - significance (what this time of year means in the
     liturgical calendar, in plain common language)
   - collect (the collect for that Sunday, from the 1979
     Book of Common Prayer)
   - days (Sunday through Saturday, with the Daily Office
     readings and psalms appointed for each day; references
     only, never the full scripture text)
   - collects on a day (only when that day has its own
     collect in the Prayer Book, such as Christmas Eve,
     Christmas Day, or a saint's day)

   Daily Office Lectionary, 1979 Book of Common Prayer:
   Year One begins on the First Sunday of Advent before an
   odd-numbered year. Year Two begins before an even-numbered
   year. Advent 2026 begins Year One.
   ============================================================ */

const WEEK = {

  dateRange: "December 20 to 26, 2026",
  season: "Fourth Week of Advent, into Christmas",
  intro: "Pray the week with the church. Read a little each day, morning or evening, and let the collect carry you through the week.",
  significance: "Advent is the church's season of waiting, and this is its final week. For four weeks we have prayed with Israel's longing for the Messiah and with the church's longing for Christ to come again in glory, learning again that we cannot save ourselves and that God keeps his promises in his own time. At Christmas, that waiting gives way to wonder. In Jesus, God has taken our flesh, our sorrow, and our death into himself, so that we might share his life. The calendar refuses to let us sentimentalize it. The day after Christmas we remember Stephen, the first martyr, who saw heaven opened and forgave his killers as he died. The child in the manger is the Lord Stephen confessed. To receive Christ at Christmas is to be drawn into his life, his witness, and his resurrection hope.",

  collect: {
    title: "Collect for the Fourth Sunday of Advent",
    rubric: "Pray this collect each day this week.",
    text: "Purify our conscience, Almighty God, by your daily visitation, that your Son Jesus Christ, at his coming, may find in us a mansion prepared for himself; who lives and reigns with you, in the unity of the Holy Spirit, one God, now and for ever.",
    source: "The Book of Common Prayer (1979), page 212."
  },

  days: [
    {
      day: "Sunday",
      date: "2026-12-20",
      dateLabel: "December 20, 2026",
      label: "Fourth Sunday of Advent",
      psalms: { morning: "24, 29", evening: "8, 84" },
      readings: [
        { kind: "Old Testament", reference: "Isaiah 42:1-12" },
        { kind: "New Testament", reference: "Ephesians 6:10-20" },
        { kind: "Gospel", reference: "John 3:16-21" }
      ]
    },
    {
      day: "Monday",
      date: "2026-12-21",
      dateLabel: "December 21, 2026",
      label: "Monday in the Fourth Week of Advent",
      psalms: { morning: "61, 62", evening: "112, 115" },
      readings: [
        { kind: "Old Testament", reference: "Isaiah 11:1-9" },
        { kind: "New Testament", reference: "Revelation 20:1-10" },
        { kind: "Gospel", reference: "John 5:30-47" }
      ]
    },
    {
      day: "Tuesday",
      date: "2026-12-22",
      dateLabel: "December 22, 2026",
      label: "Tuesday in the Fourth Week of Advent",
      psalms: { morning: "66, 67", evening: "116, 117" },
      readings: [
        { kind: "Old Testament", reference: "Isaiah 11:10-16" },
        { kind: "New Testament", reference: "Revelation 20:11-21:8" },
        { kind: "Gospel", reference: "Luke 1:5-25" }
      ]
    },
    {
      day: "Wednesday",
      date: "2026-12-23",
      dateLabel: "December 23, 2026",
      label: "Wednesday in the Fourth Week of Advent",
      psalms: { morning: "72", evening: "111, 113" },
      readings: [
        { kind: "Old Testament", reference: "Isaiah 28:9-22" },
        { kind: "New Testament", reference: "Revelation 21:9-21" },
        { kind: "Gospel", reference: "Luke 1:26-38" }
      ]
    },
    {
      day: "Thursday",
      date: "2026-12-24",
      dateLabel: "December 24, 2026",
      label: "Christmas Eve",
      collects: [
        {
          title: "Collect for Christmas Eve",
          text: "O God, you have caused this holy night to shine with the brightness of the true Light: Grant that we, who have known the mystery of that Light on earth, may also enjoy him perfectly in heaven; where with you and the Holy Spirit he lives and reigns, one God, in glory everlasting.",
          source: "The Book of Common Prayer (1979), page 212."
        }
      ],
      psalms: { morning: "45, 46", evening: "89:1-29" },
      readings: [
        { kind: "Old Testament", reference: "Isaiah 35:1-10" },
        { kind: "New Testament", reference: "Revelation 22:12-17, 21" },
        { kind: "Gospel", reference: "Luke 1:67-80" },
        { kind: "Evening, Old Testament", reference: "Isaiah 59:15b-21" },
        { kind: "Evening, New Testament", reference: "Philippians 2:5-11" }
      ],
      note: "The last two readings are appointed for Christmas Eve evening."
    },
    {
      day: "Friday",
      date: "2026-12-25",
      dateLabel: "December 25, 2026",
      label: "Christmas Day, the Nativity of Our Lord",
      collectsNote: "The Prayer Book gives three collects for Christmas Day. Pray one, or pray all three through the day.",
      collects: [
        {
          title: "Collect for Christmas Day",
          text: "O God, you make us glad by the yearly festival of the birth of your only Son Jesus Christ: Grant that we, who joyfully receive him as our Redeemer, may with sure confidence behold him when he comes to be our Judge; who lives and reigns with you and the Holy Spirit, one God, now and for ever.",
          source: "The Book of Common Prayer (1979), page 212."
        },
        {
          title: "Or this collect",
          text: "O God, you have caused this holy night to shine with the brightness of the true Light: Grant that we, who have known the mystery of that Light on earth, may also enjoy him perfectly in heaven; where with you and the Holy Spirit he lives and reigns, one God, in glory everlasting.",
          source: "The Book of Common Prayer (1979), page 212."
        },
        {
          title: "Or this collect",
          text: "Almighty God, you have given your only-begotten Son to take our nature upon him, and to be born this day of a pure virgin: Grant that we, who have been born again and made your children by adoption and grace, may daily be renewed by your Holy Spirit; through our Lord Jesus Christ, to whom with you and the same Spirit be honor and glory, now and for ever.",
          source: "The Book of Common Prayer (1979), page 213."
        }
      ],
      psalms: { morning: "2, 85", evening: "110:1-5, 132" },
      readings: [
        { kind: "Old Testament", reference: "Zechariah 2:10-13" },
        { kind: "New Testament", reference: "1 John 4:7-16" },
        { kind: "Gospel", reference: "John 3:31-36" }
      ]
    },
    {
      day: "Saturday",
      date: "2026-12-26",
      dateLabel: "December 26, 2026",
      label: "Saint Stephen, Deacon and Martyr",
      collects: [
        {
          title: "Collect for Saint Stephen",
          text: "We give you thanks, O Lord of glory, for the example of the first martyr Stephen, who looked up to heaven and prayed for his persecutors to your Son Jesus Christ, who stands at your right hand; where he lives and reigns with you and the Holy Spirit, one God, in glory everlasting.",
          source: "The Book of Common Prayer (1979), page 237."
        }
      ],
      psalms: { morning: "28, 30", evening: "118" },
      readings: [
        { kind: "Morning, Old Testament", reference: "2 Chronicles 24:17-22" },
        { kind: "Morning, New Testament", reference: "Acts 6:1-7" },
        { kind: "Evening, Old Testament", reference: "Wisdom 4:7-15" },
        { kind: "Evening, New Testament", reference: "Acts 7:59-8:8" }
      ]
    }
  ],

  sourceNote: "Readings and psalms are from the Daily Office Lectionary in The Book of Common Prayer (1979), Year One. Tap a reading to open it in the NRSV. Read two in the morning and one in the evening, or all three at once. There is no wrong way to begin."

};
