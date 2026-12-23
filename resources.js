const RESOURCES = {
  intro: "These are books from Pastor Joshua's own shelf, the ones that have shaped his preaching, prayer, and care for people. Browse by category, find a title that speaks to a question you are carrying, and ask him about it. He would love to talk books with you.",
  categories: [
    {
      name: "Theology and Doctrine",
      note: "Big questions about who God is and what God has done for us in Jesus.",
      books: [
        { title: "Church Dogmatics I.2: The Doctrine of the Word of God", author: "Karl Barth", description: "A deep study of how God speaks to us and how we come to know God through Jesus and Scripture.", goodFor: "Readers who want to go deep on how God reveals himself." },
        { title: "The Epistle to the Romans", author: "Karl Barth", description: "Barth's famous reading of Paul's letter to the Romans, stressing that God is God and grace is truly grace.", goodFor: "Anyone studying Romans who wants to be challenged and encouraged." },
        { title: "Christ and Adam", author: "Karl Barth", description: "A short book on Romans 5 that sees all of humanity summed up in Adam and, more truly, in Christ.", goodFor: "A first taste of Barth in a small, manageable size." },
        { title: "The Word of God and the Word of Man", author: "Karl Barth", description: "Early essays and lectures on preaching, the Bible, and why our words about God always point beyond themselves.", goodFor: "Preachers and teachers thinking about what a sermon really is." },
        { title: "The Doctrine of Reconciliation (Church Dogmatics IV)", author: "Karl Barth", description: "Barth's great account of how God in Christ makes peace with a broken world and gathers a people.", goodFor: "Readers wrestling with the cross, forgiveness, and new life." },
        { title: "Christmas", author: "Karl Barth", description: "Short Christmas meditations on the wonder that the Word became flesh and dwelt among us.", goodFor: "Advent and Christmas reading that keeps the season centered on Jesus." },
        { title: "Atonement: The Person and Work of Christ", author: "T. F. Torrance", description: "A warm and careful account of Jesus' life, death, and resurrection as God's healing work for humanity.", goodFor: "Anyone asking what Jesus' death actually accomplished." },
        { title: "Incarnation: The Person and Life of Christ", author: "T. F. Torrance", description: "A study of Jesus as fully God and fully human, and why that matters for our salvation.", goodFor: "Readers who want to understand why Jesus had to be truly human." },
        { title: "God in Search of Man", author: "Abraham J. Heschel", description: "A Jewish theologian reflects on wonder, prayer, and a God who seeks relationship with people.", goodFor: "Anyone whose faith feels dry and who longs to recover a sense of awe." },
        { title: "Orthodoxy", author: "G. K. Chesterton", description: "A joyful, witty defense of the Christian faith, written like an adventure story.", goodFor: "Skeptics and curious friends who enjoy a good argument told with humor." },
        { title: "Ethics", author: "Dietrich Bonhoeffer", description: "Bonhoeffer's unfinished work on living faithfully and responsibly in a complicated world.", goodFor: "Readers asking how faith should shape everyday decisions." },
        { title: "Anselm of Canterbury: The Major Works", author: "Anselm of Canterbury", description: "Classic writings on why God became human and on faith seeking understanding.", goodFor: "Anyone curious about how Christians have thought about the cross for centuries." },
        { title: "On the Incarnation and On God and Christ", author: "St. Athanasius and St. Gregory of Nazianzus", description: "Two early church classics on Jesus becoming human so that we might share in God's life.", goodFor: "A short, rich introduction to the faith of the early church." },
        { title: "City of God", author: "St. Augustine", description: "Augustine's sweeping vision of two cities, the city of man and the city of God, and where our true home lies.", goodFor: "Readers thinking about faith, culture, and hope in troubled times." },
        { title: "Signature Classics", author: "C. S. Lewis", description: "A collection of Lewis's best known works on faith, pain, temptation, and the life to come.", goodFor: "New believers and curious readers who want a trusted starting place." },
        { title: "Patmos", author: "C. Baxter Kruger", description: "A story shaped conversation that opens up the love of the Father, Son, and Holy Spirit.", goodFor: "Readers who learn best through story rather than argument." },
        { title: "Across All Worlds: Jesus Inside Our Darkness", author: "C. Baxter Kruger", description: "A hopeful look at Jesus entering our darkest places rather than waiting for us to climb out.", goodFor: "Anyone who feels far from God and wonders if Jesus is near." },
        { title: "Jesus and the Undoing of Adam", author: "C. Baxter Kruger", description: "A fresh telling of how Jesus steps into our broken humanity and makes it new.", goodFor: "Readers rethinking what happened at the cross and in the resurrection." },
        { title: "Jesus Wants to Save Christians", author: "Rob Bell", description: "A call for the church to recover the story of Scripture and live for the sake of the world.", goodFor: "Anyone uneasy with a faith that only looks inward." },
        { title: "The Forgotten Jesus", author: "Robby Gallaty", description: "A guide to Jesus' Jewish world and how it helps us hear his teaching more clearly.", goodFor: "Bible readers who want the Gospels to come alive in context." },
        { title: "Lamb of the Free", author: "Andrew Remington Rillera", description: "A careful study of sacrifice in the Bible and what it means for understanding Jesus' death.", goodFor: "Readers asking hard questions about sacrifice and the cross." }
      ]
    },
    {
      name: "Prayer, Spirituality, and Formation",
      note: "Books for slowing down, praying honestly, and growing in Christ over time.",
      books: [
        { title: "Life of the Beloved", author: "Henri Nouwen", description: "A gentle reminder that we are God's beloved children before we achieve anything.", goodFor: "Anyone who struggles to believe God truly delights in them." },
        { title: "The Return of the Prodigal Son", author: "Henri Nouwen", description: "Reflections on Rembrandt's painting and on coming home to the Father who runs to meet us.", goodFor: "People who feel like the younger son, the older brother, or both." },
        { title: "The Sabbath", author: "Abraham Joshua Heschel", description: "A beautiful meditation on rest as a gift, not a reward for finishing our work.", goodFor: "Busy people learning to receive a day of rest." },
        { title: "God Is in the Manger", author: "Dietrich Bonhoeffer", description: "Advent and Christmas reflections written by a pastor who knew suffering and hope.", goodFor: "Daily reading through Advent and the Christmas season." },
        { title: "A Long Obedience in the Same Direction", author: "Eugene H. Peterson", description: "Reflections on the Psalms of Ascent about following Jesus slowly and faithfully for the long haul.", goodFor: "Anyone tired of quick fixes in the spiritual life." },
        { title: "Reversed Thunder", author: "Eugene H. Peterson", description: "A reading of Revelation as a book of worship and hope, not fear.", goodFor: "Readers who find Revelation confusing or frightening." },
        { title: "Unspoken Sermons", author: "George MacDonald", description: "Sermons full of imagination and warmth about God's fatherly love.", goodFor: "Devotional reading that stirs both heart and mind." },
        { title: "The Sacred Journey", author: "Frederick Buechner", description: "A memoir of Buechner's early life and his slow discovery of grace in ordinary days.", goodFor: "Anyone reflecting on where God has been in their own story." },
        { title: "Ruthless Trust", author: "Brennan Manning", description: "An invitation to trust God's love completely, even when life makes little sense.", goodFor: "People learning to rest in grace instead of striving." },
        { title: "Into the Silent Land", author: "Martin Laird", description: "A guide to contemplative prayer and resting quietly in God's presence.", goodFor: "Anyone wanting to move beyond words in prayer." },
        { title: "The Deeply Formed Life", author: "Rich Villodas", description: "A practical path to a slower, deeper life with God in a hurried and divided world.", goodFor: "Readers building healthy rhythms of prayer, rest, and community." },
        { title: "From Burned Out to Beloved", author: "Bethany Dearborn Hiser", description: "An honest story and guide for caregivers who are exhausted and need soul care themselves.", goodFor: "Helpers, parents, and ministry workers running on empty." },
        { title: "The Gift of Being Yourself", author: "David G. Benner", description: "A short book on knowing ourselves truly because we are known and loved by God.", goodFor: "Anyone doing honest inner work with God." }
      ]
    },
    {
      name: "Pastoral Ministry",
      note: "For pastors, leaders, and anyone who cares for people in Jesus' name.",
      books: [
        { title: "The Pastor", author: "Eugene H. Peterson", description: "Peterson's memoir of learning to be a pastor slowly, locally, and prayerfully.", goodFor: "Pastors and anyone wondering what faithful ministry looks like." },
        { title: "Letters to a Young Pastor", author: "Eric E. Peterson and Eugene H. Peterson", description: "Father and son letters full of wisdom for the early years of ministry.", goodFor: "New pastors, ministry students, and those who support them." },
        { title: "Working the Angles: The Shape of Pastoral Integrity", author: "Eugene H. Peterson", description: "A call for pastors to give their best attention to prayer, Scripture, and spiritual direction.", goodFor: "Leaders who feel pulled in every direction but toward God." },
        { title: "Telling the Truth", author: "Frederick Buechner", description: "Reflections on preaching the gospel as comedy, tragedy, and fairy tale, all at once.", goodFor: "Preachers and storytellers who want to speak with honesty and hope." },
        { title: "The Leader's Journey", author: "Jim Herrington, Trisha Taylor, and R. Robert Creech", description: "A guide for church leaders to grow in self awareness and lead from a healthy soul.", goodFor: "Elders, staff, and team leaders facing conflict or change." },
        { title: "Practical Theology and Qualitative Research", author: "John Swinton and Harriet Mowat", description: "A guide to listening carefully to real people's lives when doing theology and ministry.", goodFor: "Students and leaders who want to understand their community better." }
      ]
    },
    {
      name: "Bible and Interpretation",
      note: "Guides and commentaries that help us hear Scripture well and read it with the church.",
      books: [
        { title: "The Prophets", author: "Abraham J. Heschel", description: "A passionate study of the Hebrew prophets and God's concern for justice and mercy.", goodFor: "Readers who want the prophets to feel urgent and alive." },
        { title: "The Epic of Eden", author: "Sandra Richter", description: "A clear tour of the Old Testament story, from creation to exile and hope.", goodFor: "Anyone who gets lost in the Old Testament and wants the big picture." },
        { title: "Paul: An Apostle's Journey", author: "Douglas A. Campbell", description: "A fresh biography of Paul that follows his life, travels, and letters in order.", goodFor: "Readers who want Paul to feel like a real person, not just a name." },
        { title: "Getting Involved with God: Rediscovering the Old Testament", author: "Ellen F. Davis", description: "Warm essays that show how the Old Testament still speaks to prayer and daily life.", goodFor: "Anyone who avoids the Old Testament because it feels distant." },
        { title: "The Lost World of Genesis One", author: "John H. Walton", description: "A look at Genesis 1 through ancient eyes, focusing on God ordering creation as his temple.", goodFor: "Readers with questions about Genesis, science, and creation." },
        { title: "The Misunderstood Jew", author: "Amy-Jill Levine", description: "A Jewish scholar helps Christians understand Jesus and his world without old stereotypes.", goodFor: "Bible readers who want to honor the Jewish roots of our faith." },
        { title: "The Beast That Crouches at the Door", author: "David Fohrman", description: "A close reading of Adam and Eve and Cain and Abel, and what they teach about temptation.", goodFor: "Anyone studying the opening chapters of Genesis." },
        { title: "Life Abounding: A Reading of John's Gospel", author: "Brendan Byrne", description: "A clear, chapter by chapter reading of John centered on Jesus' gift of abundant life.", goodFor: "Small groups and readers working slowly through John." },
        { title: "Written That You May Believe", author: "Sandra Schneiders", description: "An introduction to John's Gospel, its story, symbols, and call to faith.", goodFor: "Readers who love John and want to understand it more deeply." },
        { title: "Revelation for the Rest of Us", author: "Scot McKnight", description: "An accessible guide to Revelation as a call to worship and faithful witness.", goodFor: "Anyone curious about Revelation but wary of wild speculation." },
        { title: "Spiritual Reading", author: "Angela Lou Harvey", description: "A study of reading Scripture slowly and prayerfully as a way of meeting God.", goodFor: "Readers who want their Bible reading to become prayer." },
        { title: "Sanctified Vision", author: "John J. O'Keefe and R. R. Reno", description: "A look at how the early church read the Bible and what we can learn from them.", goodFor: "Anyone interested in older, richer ways of reading Scripture." },
        { title: "The Word of a Humble God", author: "Karen R. Keen", description: "A kind introduction to how the Bible came to us and how to read it with humility.", goodFor: "Readers with honest questions about the Bible's origins." },
        { title: "Hearing the New Testament: Strategies for Interpretation", author: "Joel B. Green (editor)", description: "Essays on the many ways scholars and the church listen to the New Testament.", goodFor: "Students who want a map of approaches to Bible study." },
        { title: "Reading Backwards", author: "Richard B. Hays", description: "A study of how the Gospel writers echo Israel's Scriptures to tell us who Jesus is.", goodFor: "Readers who want to spot Old Testament echoes in the Gospels." },
        { title: "Ruth", author: "Judy Fentress-Williams", description: "A commentary on Ruth's story of loyalty, loss, and God's quiet providence.", goodFor: "Anyone teaching or studying Ruth in a group." },
        { title: "Esther (JPS Bible Commentary)", author: "Adele Berlin", description: "A detailed commentary on Esther from a Jewish perspective, full of insight on the story.", goodFor: "Readers studying Esther closely, verse by verse." },
        { title: "Esther", author: "Carol M. Bechtel", description: "A pastoral commentary on Esther for preaching and teaching in the church.", goodFor: "Teachers and preachers preparing to share Esther's story." },
        { title: "Touching the Altar: The Old Testament for Christian Worship", author: "Carol M. Bechtel (editor)", description: "Essays on how the Old Testament deepens Christian worship, prayer, and preaching.", goodFor: "Worship leaders and anyone planning services rooted in Scripture." },
        { title: "A Theological Introduction to the Old Testament", author: "Bruce C. Birch, Walter Brueggemann, Terence E. Fretheim, and David L. Petersen", description: "An introduction to each part of the Old Testament and its message about God.", goodFor: "Students who want a solid overview with theological depth." },
        { title: "Introducing the New Testament: Its Literature and Theology", author: "Paul J. Achtemeier, Joel B. Green, and Marianne Meye Thompson", description: "A thorough introduction to the New Testament books, their world, and their message.", goodFor: "Readers who want background before diving into each book." }
      ]
    },
    {
      name: "Church History",
      note: "Stories of God's people across the centuries, and the lives behind the books.",
      books: [
        { title: "Karl Barth: His Life from Letters and Autobiographical Texts", author: "Eberhard Busch", description: "A biography of Barth told largely in his own words, from pastor to professor.", goodFor: "Anyone curious about the man behind the theology." },
        { title: "Letters", author: "Karl Barth", description: "A collection of Barth's letters to friends, family, and fellow theologians across many years.", goodFor: "Readers who enjoy seeing a thinker's heart in everyday correspondence." },
        { title: "Readings in World Christian History, Vol. 1", author: "John W. Coakley and Andrea Sterk (editors)", description: "Primary sources from the early church through the medieval world, in the writers' own voices.", goodFor: "Students who want to hear history firsthand, not just summaries." },
        { title: "The Story of Christianity, Vol. I", author: "Justo L. Gonzalez", description: "A readable history of the church from the apostles to the eve of the Reformation.", goodFor: "Anyone who wants the big story of the church in plain language." },
        { title: "The Story of Christianity, Vol. II: The Reformation to the Present Day", author: "Justo L. Gonzalez", description: "The story continues through the Reformation, revivals, and the worldwide church today.", goodFor: "Readers asking how we got to the church we know now." }
      ]
    },
    {
      name: "Languages and Study Tools",
      note: "The tools behind the sermons, for reading Scripture in its original languages.",
      books: [
        { title: "Septuaginta: A Reader's Edition, Vols. I and II", author: "Edited by Alfred Rahlfs and Robert Hanhart", description: "The Old Testament in ancient Greek, the version the early church read and quoted.", goodFor: "Greek readers tracing how the New Testament quotes the Old." },
        { title: "Greek New Testament: A Reader's Edition", author: "Edited by Richard J. Goodrich and Albert L. Lukaszewski", description: "The New Testament in Greek with helpful vocabulary notes on every page.", goodFor: "Students building confidence reading Greek without stopping constantly." },
        { title: "Novum Testamentum Graece (NA28)", author: "Edited by Barbara Aland and others", description: "The standard scholarly Greek New Testament, with notes on ancient manuscripts.", goodFor: "Serious study of the text behind our English translations." },
        { title: "A Primer of Biblical Greek", author: "N. Clayton Croy", description: "A friendly first textbook for learning the Greek of the New Testament.", goodFor: "Beginners who want to start Greek one small step at a time." },
        { title: "A Reader's Greek-English Lexicon of the New Testament", author: "Sakae Kubo", description: "A verse by verse vocabulary help for reading the Greek New Testament.", goodFor: "Greek readers who need quick help with uncommon words." },
        { title: "A Biblical Hebrew and Aramaic Lexicon", author: "Frank Matheus", description: "A dictionary for the Hebrew and Aramaic words of the Old Testament.", goodFor: "Students reading the Old Testament in its original language." },
        { title: "From Topic to Thesis", author: "Michael Kibbe", description: "A practical guide to turning a research idea into a clear, well argued paper.", goodFor: "Students writing papers for school, seminary, or personal study." }
      ]
    }
  ]
};
