const mongoose = require('mongoose');

const uri = 'mongodb://localhost:27017/teamapp';

const memberSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, trim: true },
  roll: { type: String, required: true },
  year: { type: String, required: true },
  degree: { type: String, required: true },
  project: { type: String },
  hobbies: { type: String },
  certificate: { type: String },
  internship: { type: String },
  aboutYourAim: { type: String },
  image: { type: String },
}, { versionKey: false });

const Member = mongoose.model('Member', memberSchema);

const members = [
  {
    name: 'Rohit Kumar',
    email: 'rk8606@srmist.edu.in',
    roll: 'TM001',
    year: '3rd Year',
    degree: 'B.Tech',
    project: 'Team member directory',
    hobbies: 'Coding, Cricket',
    certificate: 'Not provided',
    internship: 'Not provided',
    aboutYourAim: 'Wants to build reliable full-stack apps.',
  },
  {
    name: 'Bhoomi Jain S',
    email: 'bj7842@srmist.edu.in',
    roll: 'TM002',
    year: '3rd Year',
    degree: 'B.Tech',
    project: 'Team member directory',
    hobbies: 'Design, Reading',
    certificate: 'Not provided',
    internship: 'Not provided',
    aboutYourAim: 'Wants to contribute to user-friendly products.',
  },
  {
    name: 'Vivek Aryan',
    email: 'va4211@srmist.edu.in',
    roll: 'TM003',
    year: '3rd Year',
    degree: 'B.Tech',
    project: 'Team member directory',
    hobbies: 'Problem solving, Music',
    certificate: 'Not provided',
    internship: 'Not provided',
    aboutYourAim: 'Wants to grow as a software engineer.',
  },
];

async function run() {
  await mongoose.connect(uri);

  for (const member of members) {
    const exists = await Member.findOne({ email: member.email });
    if (!exists) {
      await Member.create(member);
      console.log(`Inserted ${member.name}`);
    } else {
      console.log(`Skipped ${member.name} (already exists)`);
    }
  }

  await mongoose.disconnect();
}

run().catch(async (error) => {
  console.error(error.message);
  try {
    await mongoose.disconnect();
  } catch (_) {
    // ignore disconnect errors on failure
  }
  process.exit(1);
});
