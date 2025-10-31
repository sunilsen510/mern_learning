const  { Schema, model, Mongoose } = require("mongoose");

const serviceSchema = new Schema({
    service: { type: String, required: true },
    description:  { type: String, required: true },
    price: { type: String, required: true },
    category: { type: String, required: true },
    provider: { type: String, required: true },
});

const Service = new model("Service", serviceSchema);

module.exports = Service;


// service router, service-controller aur main js mai service se related code add kiya 



// ab hum mongodb compass mai jakr ke    --> new collection create --> service name diya --> uske baad mai -->  add data --> insert document  --> paste kiya data ko 

// [
//   {
//     "id": 1,
//     "service": "Web Development",
//     "description": "Full-stack web development services using MERN stack for responsive and scalable web apps.",
//     "price": "₹25,000",
//     "category": "IT & Software",
//     "provider": "CodeCraft Solutions"
//   },
//   {
//     "id": 2,
//     "service": "UI/UX Design",
//     "description": "Professional interface and experience design for mobile and web applications.",
//     "price": "₹15,000",
//     "category": "Design",
//     "provider": "PixelStudio"
//   },
//   {
//     "id": 3,
//     "service": "Digital Marketing",
//     "description": "SEO, SEM, and social media campaigns to boost your brand visibility online.",
//     "price": "₹10,000",
//     "category": "Marketing",
//     "provider": "GrowthMark Agency"
//   },
//   {
//     "id": 4,
//     "service": "Content Writing",
//     "description": "High-quality blog posts, website content, and product descriptions tailored to your niche.",
//     "price": "₹3,000",
//     "category": "Writing",
//     "provider": "WordFlow Writers"
//   },
//   {
//     "id": 5,
//     "service": "Mobile App Development",
//     "description": "Custom Android and iOS app development with modern UI and strong backend support.",
//     "price": "₹40,000",
//     "category": "IT & Software",
//     "provider": "Appify Labs"
//   },
//   {
//     "id": 6,
//     "service": "Graphic Design",
//     "description": "Creative logos, banners, posters, and branding materials designed professionally.",
//     "price": "₹5,000",
//     "category": "Design",
//     "provider": "Artistic Vision"
//   },
//   {
//     "id": 7,
//     "service": "Video Editing",
//     "description": "Professional video editing for YouTube, reels, and brand promos with motion graphics.",
//     "price": "₹7,000",
//     "category": "Media Production",
//     "provider": "EditX Studio"
//   },
//   {
//     "id": 8,
//     "service": "Home Cleaning",
//     "description": "Deep cleaning and sanitization services for homes, kitchens, and offices.",
//     "price": "₹2,500",
//     "category": "Home Services",
//     "provider": "CleanCare"
//   },
//   {
//     "id": 9,
//     "service": "Plumbing Services",
//     "description": "Leak repair, bathroom fitting, and water system installation at affordable rates.",
//     "price": "₹1,200",
//     "category": "Maintenance",
//     "provider": "FixIt Crew"
//   },
//   {
//     "id": 10,
//     "service": "Photography",
//     "description": "Professional event, product, and portrait photography with editing and retouching.",
//     "price": "₹8,000",
//     "category": "Media Production",
//     "provider": "LensPro Studio"
//   }
// ]