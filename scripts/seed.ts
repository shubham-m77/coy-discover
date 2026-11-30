import mongoose from "mongoose";
import connectDB from "../lib/mongodb"; 
import Profile from "../models/Profile"; 

const profiles = [
  {
    name: "Aarav",
    age: 23,
    photo: "https://randomuser.me/api/portraits/men/1.jpg",
    bio: "Coffee, conversations and spontaneous road trips.",
    location: "Delhi",
    interests: ["Travel", "Photography", "Music"],
    likedCurrentUser: true,
  },
  {
    name: "Ananya",
    age: 22,
    photo: "https://randomuser.me/api/portraits/women/1.jpg",
    bio: "Finding beauty in little things.",
    location: "Mumbai",
    interests: ["Reading", "Art", "Travel"],
    likedCurrentUser: false,
  },
  {
    name: "Rohan",
    age: 24,
    photo: "https://randomuser.me/api/portraits/men/2.jpg",
    bio: "Tech enthusiast and weekend explorer.",
    location: "Bangalore",
    interests: ["Technology", "Gaming", "Fitness"],
    likedCurrentUser: true,
  },
  {
    name: "Isha",
    age: 21,
    photo: "https://randomuser.me/api/portraits/women/2.jpg",
    bio: "Sunsets, music and meaningful conversations.",
    location: "Pune",
    interests: ["Music", "Dancing", "Movies"],
    likedCurrentUser: false,
  },
  {
    name: "Kabir",
    age: 25,
    photo: "https://randomuser.me/api/portraits/men/3.jpg",
    bio: "Living life one adventure at a time.",
    location: "Jaipur",
    interests: ["Travel", "Sports", "Photography"],
    likedCurrentUser: false,
  },
  {
    name: "Meera",
    age: 23,
    photo: "https://randomuser.me/api/portraits/women/3.jpg",
    bio: "Books are my favourite escape.",
    location: "Delhi",
    interests: ["Reading", "Writing", "Coffee"],
    likedCurrentUser: true,
  },
  {
    name: "Arjun",
    age: 22,
    photo: "https://randomuser.me/api/portraits/men/4.jpg",
    bio: "Football, fitness and good food.",
    location: "Chandigarh",
    interests: ["Football", "Fitness", "Cooking"],
    likedCurrentUser: false,
  },
  {
    name: "Kiara",
    age: 24,
    photo: "https://randomuser.me/api/portraits/women/4.jpg",
    bio: "Creative soul with a curious mind.",
    location: "Mumbai",
    interests: ["Fashion", "Art", "Travel"],
    likedCurrentUser: false,
  },
  {
    name: "Dev",
    age: 26,
    photo: "https://randomuser.me/api/portraits/men/5.jpg",
    bio: "Developer by profession, explorer by passion.",
    location: "Bangalore",
    interests: ["Coding", "Technology", "Travel"],
    likedCurrentUser: false,
  },
  {
    name: "Sanya",
    age: 22,
    photo: "https://randomuser.me/api/portraits/women/5.jpg",
    bio: "Dancing through life.",
    location: "Hyderabad",
    interests: ["Dancing", "Music", "Fitness"],
    likedCurrentUser: true,
  },
  {
    name: "Aditya",
    age: 25,
    photo: "https://randomuser.me/api/portraits/men/6.jpg",
    bio: "Mountains over beaches, always.",
    location: "Dehradun",
    interests: ["Hiking", "Travel", "Photography"],
    likedCurrentUser: false,
  },
  {
    name: "Tara",
    age: 23,
    photo: "https://randomuser.me/api/portraits/women/6.jpg",
    bio: "Artist, dreamer and chai lover.",
    location: "Jaipur",
    interests: ["Painting", "Art", "Reading"],
    likedCurrentUser: false,
  },
  {
    name: "Vihaan",
    age: 21,
    photo: "https://randomuser.me/api/portraits/men/7.jpg",
    bio: "Always up for a new experience.",
    location: "Patna",
    interests: ["Cricket", "Music", "Travel"],
    likedCurrentUser: false,
  },
  {
    name: "Riya",
    age: 24,
    photo: "https://randomuser.me/api/portraits/women/7.jpg",
    bio: "Collecting memories, not things.",
    location: "Kolkata",
    interests: ["Travel", "Movies", "Photography"],
    likedCurrentUser: true,
  },
  {
    name: "Ishaan",
    age: 23,
    photo: "https://randomuser.me/api/portraits/men/8.jpg",
    bio: "A little bit of everything.",
    location: "Mumbai",
    interests: ["Gaming", "Music", "Sports"],
    likedCurrentUser: false,
  },
  {
    name: "Diya",
    age: 22,
    photo: "https://randomuser.me/api/portraits/women/8.jpg",
    bio: "Making ordinary days extraordinary.",
    location: "Delhi",
    interests: ["Cooking", "Reading", "Travel"],
    likedCurrentUser: false,
  },
  {
    name: "Reyansh",
    age: 24,
    photo: "https://randomuser.me/api/portraits/men/9.jpg",
    bio: "Fitness freak with a soft corner for dogs.",
    location: "Pune",
    interests: ["Fitness", "Animals", "Football"],
    likedCurrentUser: false,
  },
  {
    name: "Aisha",
    age: 25,
    photo: "https://randomuser.me/api/portraits/women/9.jpg",
    bio: "Music makes everything better.",
    location: "Bangalore",
    interests: ["Music", "Concerts", "Travel"],
    likedCurrentUser: false,
  },
  {
    name: "Karan",
    age: 22,
    photo: "https://randomuser.me/api/portraits/men/10.jpg",
    bio: "Foodie, traveller and movie buff.",
    location: "Hyderabad",
    interests: ["Food", "Movies", "Travel"],
    likedCurrentUser: true,
  },
  {
    name: "Myra",
    age: 23,
    photo: "https://randomuser.me/api/portraits/women/10.jpg",
    bio: "Finding stories in every city.",
    location: "Goa",
    interests: ["Travel", "Writing", "Photography"],
    likedCurrentUser: false,
  },
  {
    name: "Atharv",
    age: 26,
    photo: "https://randomuser.me/api/portraits/men/11.jpg",
    bio: "Weekend cyclist and coffee enthusiast.",
    location: "Delhi",
    interests: ["Cycling", "Fitness", "Coffee"],
    likedCurrentUser: false,
  },
  {
    name: "Sara",
    age: 21,
    photo: "https://randomuser.me/api/portraits/women/11.jpg",
    bio: "Dream big, stay kind.",
    location: "Mumbai",
    interests: ["Fashion", "Dancing", "Art"],
    likedCurrentUser: false,
  },
  {
    name: "Neil",
    age: 23,
    photo: "https://randomuser.me/api/portraits/men/12.jpg",
    bio: "Music, mountains and midnight drives.",
    location: "Shimla",
    interests: ["Music", "Hiking", "Travel"],
    likedCurrentUser: false,
  },
  {
    name: "Avni",
    age: 24,
    photo: "https://randomuser.me/api/portraits/women/12.jpg",
    bio: "Passionate about design and creativity.",
    location: "Pune",
    interests: ["Design", "Art", "Photography"],
    likedCurrentUser: false,
  },
  {
    name: "Dhruv",
    age: 25,
    photo: "https://randomuser.me/api/portraits/men/13.jpg",
    bio: "Life is better with good friends.",
    location: "Chandigarh",
    interests: ["Gaming", "Football", "Movies"],
    likedCurrentUser: false,
  },
  {
    name: "Naina",
    age: 22,
    photo: "https://randomuser.me/api/portraits/women/13.jpg",
    bio: "A hopeless romantic with realistic dreams.",
    location: "Kolkata",
    interests: ["Reading", "Music", "Coffee"],
    likedCurrentUser: false,
  },
  {
    name: "Samar",
    age: 24,
    photo: "https://randomuser.me/api/portraits/men/14.jpg",
    bio: "Building things and exploring places.",
    location: "Bangalore",
    interests: ["Technology", "Startups", "Travel"],
    likedCurrentUser: true,
  },
  {
    name: "Zoya",
    age: 23,
    photo: "https://randomuser.me/api/portraits/women/14.jpg",
    bio: "Art, coffee and deep conversations.",
    location: "Delhi",
    interests: ["Art", "Coffee", "Movies"],
    likedCurrentUser: false,
  },
  {
    name: "Manav",
    age: 22,
    photo: "https://randomuser.me/api/portraits/men/15.jpg",
    bio: "Sports enthusiast and amateur photographer.",
    location: "Jaipur",
    interests: ["Cricket", "Photography", "Travel"],
    likedCurrentUser: false,
  },
  {
    name: "Tanya",
    age: 25,
    photo: "https://randomuser.me/api/portraits/women/15.jpg",
    bio: "Here for genuine connections.",
    location: "Mumbai",
    interests: ["Travel", "Fitness", "Music"],
    likedCurrentUser: false,
  },
];

async function seedDatabase() {
  try {
    await connectDB();

    console.log("Connected to MongoDB");

    // Clear existing mock profiles before reseeding.
    await Profile.deleteMany({});

    const insertedProfiles = await Profile.insertMany(profiles);

    console.log(
      `Successfully inserted ${insertedProfiles.length} profiles`
    );

    const likedCount = profiles.filter(
      (profile) => profile.likedCurrentUser
    ).length;

    console.log(`${likedCount} profiles have already liked you.`);
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedDatabase();