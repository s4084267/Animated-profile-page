# 🎨 Animated Profile Page


A beautiful, fully animated profile page with a stunning UI design. Perfect for portfolios, personal websites, or as a starting template for user profile interfaces.

![Profile Page Demo](https://img.shields.io/badge/Status-Live-success)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?logo=bootstrap&logoColor=white)

## ✨ Features

### 🎭 Stunning Animations
- **Slide-up entrance animation** for smooth page loading
- **Pulsing avatar** with rotating ring effect
- **Floating particles** in the background
- **Ocean wave animation** at the bottom
- **Ripple effects** on button clicks
- **Smooth hover transitions** on all interactive elements

### 🎯 Functionality
- ✅ **Editable Profile Fields**: Username, Email, Password, and Bio
- ✅ **Form Validation**: Real-time validation for passwords and bio length
- ✅ **Character Counter**: Live character count for bio (max 500 characters)
- ✅ **LocalStorage Integration**: Saves changes locally (no backend needed)
- ✅ **Success Notifications**: Beautiful overlay notifications on save
- ✅ **Logout Functionality**: Clear saved data with confirmation
- ✅ **Social Links**: Quick access to GitHub, LinkedIn, and Email

### 📱 Responsive Design
- Fully responsive layout that works perfectly on:
  - 📱 Mobile devices (320px and up)
  - 📱 Tablets (768px and up)
  - 💻 Desktops (1024px and up)

### 🎨 Design Highlights
- **Color Palette**: Warm reds, purples, and pinks
- **Typography**: Ysabeau SC and Libre Baskerville fonts
- **Icons**: Material Design Icons
- **Gradient Buttons**: Eye-catching gradient effects
- **Glassmorphism**: Modern, semi-transparent container design



## 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
| HTML5 | Structure |
| CSS3 | Styling & Animations |
| JavaScript | Interactivity & Form Validation |
| Bootstrap 5 | Responsive Grid & Utilities |
| Material Design Icons | Beautiful Icons |
| Google Fonts | Custom Typography |

## 📦 Installation

### Option 1: Direct Download
1. Download the `profile.html` file
2. Open it in any modern web browser
3. That's it! No installation required

### Option 2: Clone Repository
```bash
# Clone the repository
git clone https://github.com/yourusername/profile-page.git

# Navigate to the directory
cd profile-page

# Open in browser
open profile.html
```

### Option 3: GitHub Pages
1. Fork this repository
2. Go to Settings > Pages
3. Select your branch (usually `main`)
4. Click Save
5. Your site will be live at `https://yourusername.github.io/profile-page/`

## 💻 Usage

### Basic Usage
Simply open the `profile.html` file in your browser. The page is completely self-contained with all CSS and JavaScript inline.

### Customization

#### Change Colors
Update the CSS variables in the `<style>` section:
```css
:root {
    --red: #cd4f07;
    --purple: #6b5b95;
    --pink: #fff5fa;
    --brown: #333333;
    --light-pink: #f6978e;
}
```

#### Update Default Profile Data
Modify the default values in the HTML:
```html
<input type="text" id="username" value="YourUsername">
<input type="email" id="email" value="your.email@example.com">
<textarea id="bio">Your bio text here...</textarea>
```

#### Change Social Links
Update the href attributes in the social links section:
```html
<a href="https://github.com/yourusername" target="_blank">
    <i class="mdi mdi-github"></i>
</a>
```

## 🎮 Interactive Features

### Save Changes
Click the **"Save Changes"** button to store your profile information locally in your browser.

### Logout
Click the **"Logout"** button to clear all saved data and reset to default values.

### Password Change
- Fill in both "New Password" and "Confirm Password" fields
- Passwords must match to save
- Leave blank to keep current password

### Bio Editor
- Maximum 500 characters allowed
- Real-time character counter
- Color-coded warnings (green → yellow → red)

## 🔒 Data Storage

This profile page uses **localStorage** to save your data:
- Data is stored locally in your browser
- No server or database required
- Data persists across browser sessions
- Cleared when you click "Logout"

## 🌟 Key Animations

| Animation | Trigger | Effect |
|-----------|---------|--------|
| Slide Up | Page Load | Container slides up with fade-in |
| Pulse | Continuous | Avatar gently scales up and down |
| Ring Rotation | Continuous | Decorative ring rotates around avatar |
| Floating Particles | Continuous | Background particles float gently |
| Wave Animation | Continuous | Ocean waves move across bottom |
| Ripple Effect | Button Click | Circular ripple expands from click point |
| Input Focus | Focus | Input field lifts with shadow effect |
| Button Hover | Hover | Button lifts with enhanced shadow |

## 📝 Browser Support

| Browser | Supported Version |
|---------|-------------------|
| Chrome | ✅ Latest |
| Firefox | ✅ Latest |
| Safari | ✅ Latest |
| Edge | ✅ Latest |
| Opera | ✅ Latest |

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 🐛 Bug Reports

Found a bug? Please open an issue with:
- Description of the bug
- Steps to reproduce
- Expected behavior
- Screenshots (if applicable)
- Browser and version

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Sajad Ali Akbari**
- GitHub: [@sajad Ali Akbari](https://github.com/s4084267)
- LinkedIn: [Sajad Ali Akbari](https://linkedin.com/in/sajad-ali-akbari)
- Email: sjdali808@gmail.com

## 🙏 Acknowledgments

- Design inspiration from modern UI/UX trends
- Icons by [Material Design Icons](https://materialdesignicons.com/)
- Fonts by [Google Fonts](https://fonts.google.com/)
- Framework by [Bootstrap](https://getbootstrap.com/)

## 📚 Resources

- [Bootstrap Documentation](https://getbootstrap.com/docs/)
- [Material Design Icons](https://materialdesignicons.com/)
- [CSS Animations Guide](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Animations)
- [LocalStorage API](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)

## 🔮 Future Enhancements

- [ ] Add profile picture upload functionality
- [ ] Dark mode toggle
- [ ] Multiple theme options
- [ ] Export profile as PDF
- [ ] Share profile link
- [ ] Integration with backend APIs
- [ ] Multi-language support
- [ ] Accessibility improvements (ARIA labels)

## 💡 Tips

- **For Best Experience**: Use Chrome or Firefox for optimal animation performance
- **Mobile Users**: Tap anywhere on the page to see the ripple effects
- **Data Safety**: Your data is only stored locally and never sent to any server
- **Customization**: Feel free to modify colors, fonts, and layouts to match your brand

---

<div align="center">

### ⭐ Star this repo if you find it helpful!

Made with ❤️ and lots of ☕

[⬆ Back to Top](#-animated-profile-page)

</div>