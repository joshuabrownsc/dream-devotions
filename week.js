/* ============================================================
   week.js: This Week's Readings
   This is the ONLY file that changes week to week.

   Each week, update:
   - dateRange and season (the liturgical week, for example
     "Fourth Week of Advent" or "First Week of Lent")
   - collect (the collect for that Sunday, from the 1979
     Book of Common Prayer)
   - days (Sunday through Saturday, with the Daily Office
     readings and psalms appointed for each day)

   Daily Office Lectionary, 1979 Book of Common Prayer:
   Year One begins on the First Sunday of Advent before an
   odd-numbered year. Year Two begins before an even-numbered
   year. Advent 2026 begins Year One.
   ============================================================ */

const WEEK = {

  dateRange: "December 20 to 26, 2026",
  season: "Fourth Week of Advent, into Christmas",
  intro: "Pray the week with the church. Read a little each day, morning or evening, and let the collect carry you through the week.",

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
