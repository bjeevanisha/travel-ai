# Travel Itinerary Generator

A web application that generates personalized travel itineraries using AI. Users fill out a form with their travel preferences, and receive a detailed, day-by-day itinerary via email.

## 🌟 Features

- **Responsive Web Form**: Beautiful, mobile-friendly interface for collecting travel details
- **Client-Side Validation**: Real-time form validation with helpful error messages
- **AI-Powered Itinerary Generation**: Uses LLM (OpenAI/Anthropic) to create personalized travel plans
- **Email Delivery**: Sends formatted itineraries directly to users' email addresses
- **No Backend Required**: Pure frontend + n8n automation workflow

## 📋 Project Structure

```
travel-itinerary-generator/
│
├── index.html          # Main HTML file with form
├── styles.css          # CSS styling and responsive design
├── script.js           # JavaScript for validation and webhook submission
├── README.md           # This file
├── N8N_WORKFLOW.md     # Detailed n8n workflow setup guide
└── AI_USAGE.md         # Documentation of AI usage in development
```

## 🚀 Quick Start

### Prerequisites

1. **GitHub Account** (for hosting on GitHub Pages)
2. **n8n Account** (free account at [n8n.io](https://n8n.io) or self-hosted)
3. **LLM API Access** (OpenAI or Anthropic API key)
4. **Email Service** (Gmail, SMTP, or other email provider)

### Step 1: Clone or Download

```bash
git clone <your-repo-url>
cd travel-itinerary-generator
```

Or download the files directly.

### Step 2: Set Up n8n Workflow

1. Follow the detailed instructions in [`N8N_WORKFLOW.md`](N8N_WORKFLOW.md)
2. Create your n8n workflow with:
   - Webhook node (receives form data)
   - LLM node (generates itinerary)
   - Email node (sends itinerary)
3. **Copy your webhook URL** from the n8n workflow

### Step 3: Configure Frontend

1. Open `script.js`
2. Find the line: `const WEBHOOK_URL = 'YOUR_N8N_WEBHOOK_URL_HERE';`
3. Replace `YOUR_N8N_WEBHOOK_URL_HERE` with your actual n8n webhook URL

```javascript
const WEBHOOK_URL = 'https://your-n8n-instance.com/webhook/travel-itinerary';
```

### Step 4: Test Locally

1. Open `index.html` in a web browser
2. Fill out the form with test data
3. Submit and verify:
   - Form validation works
   - Webhook receives data (check n8n execution logs)
   - Email is sent successfully

### Step 5: Deploy to GitHub Pages

1. **Create a GitHub Repository**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Travel Itinerary Generator"
   git branch -M main
   git remote add origin https://github.com/yourusername/travel-itinerary-generator.git
   git push -u origin main
   ```

2. **Enable GitHub Pages**:
   - Go to your repository on GitHub
   - Click **Settings** → **Pages**
   - Under **Source**, select **main** branch and **/ (root)** folder
   - Click **Save**
   - Your site will be available at: `https://yourusername.github.io/travel-itinerary-generator/`

3. **Update Webhook URL** (if needed):
   - If your n8n instance requires CORS configuration, you may need to update webhook settings
   - GitHub Pages serves over HTTPS, so ensure your n8n webhook accepts HTTPS requests

## 📝 Form Fields

The form collects the following information:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| Destination | Text | Yes | Travel destination (e.g., "Paris, France") |
| Number of Days | Number | Yes | Trip duration (1-365 days) |
| Budget | Number | Yes | Total budget in USD |
| Mode of Travel | Select | Yes | Bus, Train, Flight, or Car |
| Number of Travelers | Number | Yes | Number of people (1-50) |
| Email Address | Email | Yes | Email to receive itinerary |
| Additional Preferences | Textarea | No | Optional preferences (max 500 chars) |

## 🎨 Customization

### Changing Colors

Edit CSS variables in `styles.css`:

```css
:root {
    --primary-color: #4A90E2;      /* Main brand color */
    --secondary-color: #50C878;   /* Success color */
    --error-color: #E74C3C;       /* Error color */
    /* ... */
}
```

### Modifying Form Fields

1. Add/remove fields in `index.html`
2. Add validation in `script.js`
3. Update n8n workflow to handle new fields

### Styling

All styles are in `styles.css`. The design is mobile-first and responsive with breakpoints at:
- 768px (tablets)
- 480px (mobile phones)

## 🔧 Troubleshooting

### Form Not Submitting

- **Check webhook URL**: Ensure `WEBHOOK_URL` in `script.js` is correct
- **Check browser console**: Look for JavaScript errors
- **Verify n8n workflow**: Ensure workflow is activated

### Email Not Received

- **Check spam folder**: Emails might be filtered
- **Verify email node**: Check n8n execution logs
- **Test email service**: Ensure email credentials are correct in n8n

### Validation Errors

- **Check field requirements**: All required fields must be filled
- **Verify input formats**: Email must be valid, numbers must be within ranges
- **Browser compatibility**: Ensure modern browser (Chrome, Firefox, Safari, Edge)

### CORS Issues

If you encounter CORS errors:
- Ensure your n8n webhook allows requests from your GitHub Pages domain
- Some n8n instances may require CORS configuration
- Consider using n8n cloud which handles CORS automatically

## 📚 Documentation

- **[N8N_WORKFLOW.md](N8N_WORKFLOW.md)**: Complete guide for setting up the n8n automation workflow
- **[AI_USAGE.md](AI_USAGE.md)**: Documentation of where and how AI was used in development

## 🛠️ Technology Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Automation**: n8n workflow automation
- **AI**: OpenAI GPT or Anthropic Claude (via n8n)
- **Hosting**: GitHub Pages
- **Email**: Gmail/SMTP (via n8n)

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork this project and customize it for your needs. Some ideas for enhancements:

- Add more form fields (dates, accommodation preferences)
- Implement PDF generation for itineraries
- Add multi-language support
- Integrate weather forecasts
- Add calendar export functionality

## ⚠️ Important Notes

1. **API Costs**: LLM API calls incur costs. Monitor your usage, especially with GPT-4 or Claude Sonnet
2. **Rate Limiting**: Consider adding rate limiting in n8n to prevent abuse
3. **Email Limits**: Free email services have sending limits
4. **Privacy**: This project sends user data to n8n. Ensure compliance with privacy regulations
5. **Security**: Never commit API keys or sensitive credentials to version control

## 📞 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review the n8n workflow documentation
3. Check n8n execution logs for errors
4. Verify all API credentials are configured correctly

## ✨ Acknowledgments

- Built with [Cursor AI](https://cursor.sh) as a development co-pilot
- Uses [n8n](https://n8n.io) for workflow automation
- Hosted on [GitHub Pages](https://pages.github.com)

---

**Happy Travel Planning! ✈️🌍**
