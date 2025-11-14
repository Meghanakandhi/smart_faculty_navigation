const mongoose = require('mongoose');
const Faculty = require('./models/Faculty');

mongoose.connect('mongodb://localhost:27017/sfnavigation', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

async function seedFacultyData() {
  await Faculty.deleteMany({ block: 'Shiridi Sai Block' });

const aimlFaculty = [
  {
    name: "Varri Appala Naidu",
    designation: "Assistant Professor, CSE (AI & Machine Learning)",
    block: "Shiridi Sai Block",
    floor: "4th floor right side of placement cell",
    photoUrl: "/faculty/naidu.jpg"
  },
  {
    name: "Venu T",
    designation: "Associate Professor, CSE (AI & Machine Learning)",
    block: "Shiridi Sai Block",
    floor: "4th floor right side of placement cell",
    photoUrl: "/faculty/venu.jpg"
  },
  {
    name: "P Sampath Kumar",
    designation: "Assistant Professor, CSE (AI & Machine Learning)",
    block: "Shiridi Sai Block",
    floor: "4th floor right side of placement cell",
    photoUrl: "/faculty/sampath.jpg"
  },
  {
    name: "K Venkata Rama Krishna Reddy",
    designation: "Assistant Professor, CSE (AI & Machine Learning)",
    block: "Shiridi Sai Block",
    floor: "4th floor right side of placement cell",
    photoUrl: "/faculty/kvrrreddy.jpg"
  },
  {
    name: "Dr V Prasad",
    designation: "Professor & Head of the Department, CSE (AI & Machine Learning)",
    block: "Shiridi Sai Block",
    floor: "4th floor right side of placement cell",
    photoUrl: "/faculty/prasad.jpg"
  },
  {
    name: "S S D K Maha Laxmi",
    designation: "Assistant Professor, CSE (AI & Machine Learning)",
    block: "Shiridi Sai Block",
    floor: "4th floor right side of placement cell",
    photoUrl: "/faculty/mahalaxmi.jpg"
  }
]

  await Faculty.insertMany(aimlFaculty);
  console.log('AIML Faculty data seeded');
  mongoose.connection.close();
}

seedFacultyData();
