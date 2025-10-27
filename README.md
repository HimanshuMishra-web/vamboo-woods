# Vamboo Woods - Handcrafted eCommerce Website

A beautiful eCommerce website for handcrafted Indian products, built with Next.js, featuring an earthy and traditional design inspired by Indian handicrafts.

## 🌟 Features

### Customer Features
- **Product Browsing**: Browse products with filters, search, and sorting
- **Product Details**: Detailed product pages with image galleries
- **Shopping Cart**: Add products to cart with quantity management
- **Bulk Purchase Enquiries**: Submit enquiries for multiple products
- **Responsive Design**: Mobile-friendly interface
- **SEO Optimized**: Search engine friendly

### Admin Features
- **Product Management**: Add, edit, and delete products
- **Enquiry Management**: View and manage customer enquiries
- **Email Notifications**: Automatic email notifications for new enquiries
- **Image Management**: Upload and manage product images via Cloudinary

### Technical Features
- **Modern Stack**: Next.js 14 with App Router, TypeScript, Tailwind CSS
- **Database**: MongoDB with Mongoose ODM
- **State Management**: React Context for cart management
- **Form Validation**: Zod schema validation
- **Email Service**: Nodemailer for email notifications
- **Image Storage**: Cloudinary for image management

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- MongoDB Atlas account (free tier)
- Gmail account for email notifications
- Cloudinary account (free tier)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd vamboo-woods
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   # Database
   MONGODB_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/vamboo-woods?retryWrites=true&w=majority

   # Email Configuration (Nodemailer)
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password

   # Cloudinary
   CLOUDINARY_CLOUD_NAME=your-cloud-name
   CLOUDINARY_API_KEY=your-api-key
   CLOUDINARY_API_SECRET=your-api-secret

   # Admin Panel
   ADMIN_EMAIL=admin@vamboowoods.com
   ADMIN_PASSWORD=your-admin-password

   # App Configuration
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. **Set up services**

   **MongoDB Atlas:**
   - Create a free MongoDB Atlas account
   - Create a new cluster
   - Get your connection string and update `MONGODB_URI`

   **Gmail for Email:**
   - Enable 2-factor authentication
   - Generate an app password
   - Use your Gmail and app password in environment variables

   **Cloudinary:**
   - Create a free Cloudinary account
   - Get your cloud name, API key, and API secret
   - Update the Cloudinary environment variables

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── admin/             # Admin panel pages
│   ├── api/               # API routes
│   ├── cart/              # Shopping cart page
│   ├── enquiry/           # Enquiry form and success pages
│   ├── products/          # Product listing and detail pages
│   └── globals.css        # Global styles
├── components/            # Reusable React components
│   ├── Footer.tsx         # Site footer
│   ├── Navigation.tsx     # Site navigation
│   └── ProductGrid.tsx    # Product grid component
├── contexts/              # React Context providers
│   └── CartContext.tsx    # Shopping cart state management
├── lib/                   # Utility libraries
│   ├── cloudinary.ts      # Cloudinary configuration
│   ├── email.ts           # Email service utilities
│   └── mongodb.ts         # MongoDB connection
└── models/                # Mongoose data models
    ├── Enquiry.ts         # Customer enquiry model
    └── Product.ts         # Product model
```

## 🎨 Design Theme

The website features an earthy, traditional design inspired by Indian handicrafts:

- **Color Palette**: Warm amber, clay, and earth tones
- **Typography**: Clean, readable fonts with traditional touches
- **Layout**: Modern responsive design with traditional elements
- **Imagery**: Focus on product photography with warm, natural lighting

## 📱 Pages

### Customer Pages
- **Homepage** (`/`): Hero section, featured products, and company info
- **Products** (`/products`): Product listing with filters and search
- **Product Detail** (`/products/[id]`): Individual product pages
- **Cart** (`/cart`): Shopping cart with quantity management
- **Enquiry** (`/enquiry`): Bulk purchase enquiry form
- **Enquiry Success** (`/enquiry/success`): Confirmation page

### Admin Pages
- **Admin Panel** (`/admin`): Dashboard for managing products and enquiries
- **Product Management**: Add, edit, and delete products
- **Enquiry Management**: View and update enquiry status

## 🔧 API Endpoints

### Products
- `GET /api/products` - Get all products (with filters)
- `POST /api/products` - Create new product
- `GET /api/products/[id]` - Get single product
- `PUT /api/products/[id]` - Update product
- `DELETE /api/products/[id]` - Delete product

### Enquiries
- `GET /api/enquiries` - Get all enquiries
- `POST /api/enquiries` - Create new enquiry
- `GET /api/enquiries/[id]` - Get single enquiry
- `PUT /api/enquiries/[id]` - Update enquiry

### Categories
- `GET /api/categories` - Get all categories with counts

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect to Vercel**
   - Push your code to GitHub
   - Connect your repository to Vercel
   - Add environment variables in Vercel dashboard

2. **Deploy**
   - Vercel will automatically deploy on every push
   - Your site will be available at `https://your-app.vercel.app`

### Other Platforms

The app can also be deployed to:
- Netlify
- Railway
- DigitalOcean App Platform
- Any Node.js hosting service

## 🔮 Future Enhancements

- **Payment Gateway**: Integrate Razorpay or Stripe for online payments
- **User Authentication**: Customer accounts and order history
- **Inventory Management**: Stock tracking and low stock alerts
- **Reviews & Ratings**: Customer review system
- **Wishlist**: Save favorite products
- **Multi-language**: Support for regional languages
- **Mobile App**: React Native mobile application

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support, email admin@vamboowoods.com or create an issue in the repository.

---

Built with ❤️ for preserving traditional Indian craftsmanship