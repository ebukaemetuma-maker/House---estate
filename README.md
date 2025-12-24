# Emetuma Chukwuebuka Estate Backend

A full-stack real estate website backend built with Node.js, Express, and MongoDB.

## Features

- 🏠 Property management system
- 📝 Contact form handling with email notifications
- 💬 WhatsApp integration
- 🔐 Admin authentication
- 📧 Email notifications
- 🗄️ MongoDB database
- 🛡️ Security middleware

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- Gmail account (for email notifications)

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd emetuma-estate-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   - Copy `.env` file and update the values:
   ```bash
   cp .env .env.local
   ```
   - Update the following variables:
     - `MONGODB_URI`: Your MongoDB connection string
     - `EMAIL_USER`: Your Gmail address
     - `EMAIL_PASS`: Your Gmail app password
     - `ADMIN_EMAIL`: Admin email for notifications
     - `JWT_SECRET`: A secure random string

4. **Set up Gmail App Password**
   - Go to Google Account settings
   - Enable 2-factor authentication
   - Generate an App Password for this application
   - Use this password in `EMAIL_PASS`

5. **Start MongoDB**
   - If using local MongoDB, start your MongoDB service
   - If using MongoDB Atlas, ensure your connection string is correct

## Running the Application

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on port 5000 (or the port specified in your `.env` file).

## API Endpoints

### Properties
- `GET /api/properties` - Get all properties (with filtering)
- `GET /api/properties/:id` - Get single property
- `POST /api/properties` - Create property (admin only)
- `PUT /api/properties/:id` - Update property (admin only)
- `DELETE /api/properties/:id` - Delete property (admin only)

### Inquiries
- `POST /api/inquiries` - Submit contact form
- `POST /api/inquiries/whatsapp` - Submit WhatsApp inquiry
- `GET /api/inquiries` - Get all inquiries (admin only)
- `PUT /api/inquiries/:id` - Update inquiry status (admin only)

### Authentication
- `POST /api/auth/login` - Admin login
- `GET /api/auth/verify` - Verify token

## Frontend Integration

Update your frontend JavaScript to use these API endpoints instead of static data.

Example:
```javascript
// Fetch properties
fetch('/api/properties')
  .then(res => res.json())
  .then(data => {
    // Handle properties data
  });

// Submit contact form
fetch('/api/inquiries', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formData)
});
```

## Database Models

### Property
- name: String (required)
- type: String (terrace, duplex, bungalow, flats)
- price: Number (required)
- description: String (required)
- features: Array of strings
- images: Array of image URLs
- bedrooms: Number
- bathrooms: Number
- area: Number (sq meters)
- location: String
- status: String (available, sold, reserved)
- isActive: Boolean

### Inquiry
- name: String (required)
- phone: String (required)
- email: String
- message: String (required)
- propertyId: ObjectId (reference to Property)
- propertyName: String
- status: String (new, contacted, qualified, closed)
- source: String (website, whatsapp, email)
- notes: Array of strings

## Security Features

- Helmet.js for security headers
- Rate limiting
- Input validation
- JWT authentication for admin routes
- CORS configuration

## Development

### Adding New Features

1. Create new routes in the `routes/` directory
2. Add corresponding models in the `models/` directory
3. Update the main `server.js` file to include new routes
4. Test thoroughly before deployment

### Testing

```bash
npm test
```

## Deployment

1. Set up a production MongoDB instance (MongoDB Atlas recommended)
2. Update environment variables for production
3. Use a process manager like PM2
4. Set up SSL certificates
5. Configure firewall and security groups

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the ISC License.

## Support

For support, please contact the development team or create an issue in the repository.</content>
<parameter name="filePath">c:\Users\HomePC\Desktop\House & estate\README.md