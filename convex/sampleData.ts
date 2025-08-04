import { mutation } from "./_generated/server";
import { v } from "convex/values";

// Sample data creation function (for demo purposes)
export const createSampleData = mutation({
  args: {},
  handler: async (ctx) => {
    // Check if sample data already exists
    const existingContractors = await ctx.db.query("contractors").take(1);
    if (existingContractors.length > 0) {
      return "Sample data already exists";
    }

    // Create sample user for contractors
    const sampleUserId = await ctx.db.insert("users", {
      name: "Sample User",
      email: "sample@example.com",
    });

    // Create sample contractors
    const contractors = [
      {
        userId: sampleUserId,
        businessName: "Rajesh Painting Services",
        trade: "painter",
        description: "Professional house painting with 10+ years experience. Specializing in interior and exterior painting.",
        location: {
          city: "Mumbai",
          state: "Maharashtra",
          pincode: "400001",
        },
        rating: 4.8,
        reviewCount: 156,
        phoneNumber: "+91 9876543210",
        isVerified: true,
        priceRange: "₹15-25/sq ft",
      },
      {
        userId: sampleUserId,
        businessName: "Modern Tiles & Flooring",
        trade: "tile_installer",
        description: "Expert tile installation for bathrooms, kitchens, and floors. Quality work guaranteed.",
        location: {
          city: "Delhi",
          state: "Delhi",
          pincode: "110001",
        },
        rating: 4.6,
        reviewCount: 89,
        phoneNumber: "+91 9876543211",
        isVerified: true,
        priceRange: "₹50-80/sq ft",
      },
      {
        userId: sampleUserId,
        businessName: "Craftsman Furniture Works",
        trade: "furniture_maker",
        description: "Custom furniture maker specializing in wooden furniture, wardrobes, and kitchen cabinets.",
        location: {
          city: "Bangalore",
          state: "Karnataka",
          pincode: "560001",
        },
        rating: 4.9,
        reviewCount: 234,
        phoneNumber: "+91 9876543212",
        isVerified: true,
        priceRange: "₹5000-15000",
      },
      {
        userId: sampleUserId,
        businessName: "Quick Fix Electricals",
        trade: "electrician",
        description: "24/7 electrical services for homes and offices. Licensed and insured electrician.",
        location: {
          city: "Pune",
          state: "Maharashtra",
          pincode: "411001",
        },
        rating: 4.7,
        reviewCount: 178,
        phoneNumber: "+91 9876543213",
        isVerified: true,
        priceRange: "₹300-500/hour",
      },
      {
        userId: sampleUserId,
        businessName: "Master Plumbing Solutions",
        trade: "plumber",
        description: "Complete plumbing solutions including pipe fitting, bathroom renovation, and leak repairs.",
        location: {
          city: "Chennai",
          state: "Tamil Nadu",
          pincode: "600001",
        },
        rating: 4.5,
        reviewCount: 145,
        phoneNumber: "+91 9876543214",
        isVerified: false,
        priceRange: "₹400-600/hour",
      },
      {
        userId: sampleUserId,
        businessName: "Wood Craft Carpentry",
        trade: "carpenter",
        description: "Skilled carpenter for door installation, furniture repair, and custom woodwork.",
        location: {
          city: "Hyderabad",
          state: "Telangana",
          pincode: "500001",
        },
        rating: 4.4,
        reviewCount: 92,
        phoneNumber: "+91 9876543215",
        isVerified: true,
        priceRange: "₹350-550/hour",
      },
    ];

    const contractorIds = [];
    for (const contractor of contractors) {
      const id = await ctx.db.insert("contractors", contractor);
      contractorIds.push(id);
    }

    return `Created ${contractorIds.length} sample contractors`;
  },
});

export const createSampleVideos = mutation({
  args: {},
  handler: async (ctx) => {
    // Get existing contractors
    const contractors = await ctx.db.query("contractors").take(6);
    if (contractors.length === 0) {
      return "No contractors found. Create contractors first.";
    }

    const videos = [
      {
        contractorId: contractors[0]._id,
        title: "Wall Painting Technique",
        description: "Professional wall painting tips and techniques for smooth finish",
        videoUrl: "sample_video_1" as any, // This would be a real storage ID in production
        duration: 45,
        views: 1250,
        likes: 89,
        tags: ["painting", "walls", "technique"],
      },
      {
        contractorId: contractors[1]._id,
        title: "Bathroom Tile Installation",
        description: "Step by step bathroom tile installation process",
        videoUrl: "sample_video_2" as any,
        duration: 120,
        views: 890,
        likes: 67,
        tags: ["tiles", "bathroom", "installation"],
      },
      {
        contractorId: contractors[2]._id,
        title: "Custom Wardrobe Making",
        description: "Creating a custom wooden wardrobe from scratch",
        videoUrl: "sample_video_3" as any,
        duration: 180,
        views: 2100,
        likes: 156,
        tags: ["furniture", "wardrobe", "woodwork"],
      },
    ];

    const videoIds = [];
    for (const video of videos) {
      const id = await ctx.db.insert("videos", video);
      videoIds.push(id);
    }

    return `Created ${videoIds.length} sample videos`;
  },
});
