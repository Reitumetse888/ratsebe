export const challenges = [
  {
    id: 1,
    title: "Phishing Email Detective",
    category: "phishing",
    difficulty: "easy",
    points: 100,
    description: "Identify the phishing email from real ones",
    longDescription: "You've received several emails. One of them is a phishing attempt trying to steal your credentials. Can you spot which one? Look for suspicious sender addresses, urgent language, and mismatched URLs.",
    hint: "Look for suspicious sender addresses and urgent language. Legitimate companies rarely ask for personal information via email.",
    question: "Which email is the phishing attempt?",
    options: [
      "Security Alert from yourbank.com",
      "Weekly Tech Newsletter", 
      "Netflix Billing Issue - URGENT",
      "All emails are legitimate"
    ],
    correctAnswer: 2,
    explanation: "The Netflix email uses urgent language, has a suspicious domain (netflix-support.secure-payment.com), and pressures you to act quickly - classic phishing tactics.",
    type: "multiple-choice",
    content: `
      <div class="email-scenario">
        <div class="email">
          <h4>From: security@yourbank.com</h4>
          <h4>Subject: Security Alert - Unusual Login Detected</h4>
          <p>We noticed a login from a new device. If this wasn't you, please click here to secure your account: <a href="#">http://yourbank-secure.com/login</a></p>
        </div>
        <div class="email">
          <h4>From: newsletter@technews.com</h4>
          <h4>Subject: Weekly Tech Updates</h4>
          <p>Check out this week's latest technology news and updates...</p>
        </div>
        <div class="email suspicious">
          <h4>From: support@netflix.com</h4>
          <h4>Subject: Billing Issue Detected - URGENT</h4>
          <p>URGENT: Your payment failed. Update your payment method now at: <a href="#">http://netflix-support.secure-payment.com</a> or your account will be suspended in 24 hours.</p>
        </div>
      </div>
    `
  },
  {
    id: 2,
    title: "Password Strength Test",
    category: "passwords",
    difficulty: "easy",
    points: 50,
    description: "Learn what makes a strong password",
    longDescription: "Test different passwords and see how long it would take to crack them. Choose the strongest password that would provide the best security!",
    hint: "Longer passwords with mixed characters, numbers, and symbols are stronger. Avoid common words and personal information.",
    question: "Which password is the most secure?",
    options: [
      "password123 (common word with numbers)",
      "P@ssw0rd! (complex but common pattern)",
      "Correct Horse Battery Staple (long passphrase)",
      "123456 (very common sequence)"
    ],
    correctAnswer: 2,
    explanation: "Long passphrases like 'Correct Horse Battery Staple' are very secure because they're long, easy to remember, and hard to crack with brute force attacks.",
    type: "multiple-choice",
    content: `
      <div class="password-game">
        <p>Which password would take the longest to crack and is most secure?</p>
        <ul>
          <li><strong>A)</strong> password123 (common word with numbers)</li>
          <li><strong>B)</strong> P@ssw0rd! (complex but common pattern)</li>
          <li><strong>C)</strong> Correct Horse Battery Staple (long passphrase)</li>
          <li><strong>D)</strong> 123456 (very common sequence)</li>
        </ul>
      </div>
    `
  },
  {
    id: 3,
    title: "Social Engineering Call",
    category: "social",
    difficulty: "medium",
    points: 150,
    description: "Handle a suspicious phone call",
    longDescription: "You receive a call from someone claiming to be from IT support. They're asking for your password to 'fix an issue'. How should you handle this situation to protect your information?",
    hint: "Legitimate IT support will never ask for your password. Always verify the identity of callers through official channels.",
    question: "What is the best response to this suspicious call?",
    options: [
      "Give them your password to get the issue fixed quickly",
      "Hang up and report the call to official IT support",
      "Ask for their employee ID and verify through company directory", 
      "Tell them you'll call back through the official company phone number"
    ],
    correctAnswer: 3,
    explanation: "Calling back through the official company number ensures you're speaking with legitimate support. Never give passwords over the phone.",
    type: "multiple-choice",
    content: `
      <div class="call-scenario">
        <p><strong>Caller:</strong> "Hello, this is John from IT Support. We've detected a virus on your computer and need your password to remove it immediately."</p>
        <p><strong>What should you do?</strong></p>
        <ul>
          <li><strong>A)</strong> Give them your password to get the issue fixed quickly</li>
          <li><strong>B)</strong> Hang up and report the call to official IT support</li>
          <li><strong>C)</strong> Ask for their employee ID and verify through company directory</li>
          <li><strong>D)</strong> Tell them you'll call back through the official company phone number</li>
        </ul>
      </div>
    `
  },
  {
    id: 4,
    title: "Privacy Settings Audit",
    category: "privacy",
    difficulty: "medium",
    points: 120,
    description: "Configure social media privacy settings",
    longDescription: "Audit a mock social media profile and configure the privacy settings to maximize your protection and control over personal information.",
    hint: "Limit who can see your personal information, posts, and contact you. Review settings regularly as platforms often update their policies.",
    question: "What is the most secure privacy configuration?",
    options: [
      "Public posts, Everyone can send requests, Everyone can look up",
      "Friends Only posts, Friends of Friends requests, Friends Only look up",
      "Only Me posts, Everyone requests, Friends Only look up",
      "Friends Only posts, Everyone requests, Everyone look up"
    ],
    correctAnswer: 1,
    explanation: "Friends Only for posts and lookups, with Friends of Friends for requests provides strong privacy while maintaining usability.",
    type: "multiple-choice",
    content: `
      <div class="privacy-game">
        <p>Configure these social media settings for maximum privacy and security:</p>
        <div class="setting">
          <label><strong>Who can see your posts?</strong></label>
          <select>
            <option>Public (Everyone)</option>
            <option>Friends of Friends</option>
            <option>Friends Only</option>
            <option>Only Me (Most Private)</option>
          </select>
        </div>
        <div class="setting">
          <label><strong>Who can send you friend requests?</strong></label>
          <select>
            <option>Everyone</option>
            <option>Friends of Friends (More Private)</option>
          </select>
        </div>
        <div class="setting">
          <label><strong>Who can look you up by email/phone?</strong></label>
          <select>
            <option>Everyone</option>
            <option>Friends of Friends</option>
            <option>Friends Only (Most Private)</option>
          </select>
        </div>
      </div>
    `
  },
  {
    id: 5,
    title: "Malware Download Alert",
    category: "malware",
    difficulty: "hard",
    points: 200,
    description: "Identify malicious download attempts",
    longDescription: "You're trying to download a software update. Which download link is safe and which might contain malware? Learn to identify legitimate sources and avoid malicious downloads.",
    hint: "Always download software from official websites. Be cautious of third-party download sites and verify file signatures when possible.",
    question: "Which download source is the safest?",
    options: [
      "adobe-reader-update-2024.exe from softwaredownloads.net",
      "Adobe Reader Installer from get.adobe.com/reader",
      "Adobe_Reader_Free_2024.zip from fileshare-free.com", 
      "All sources are equally safe"
    ],
    correctAnswer: 1,
    explanation: "Always download software from official websites. Third-party sites often bundle malware with legitimate software.",
    type: "multiple-choice",
    content: `
      <div class="download-scenario">
        <p>You need to update Adobe Reader. Which download should you choose for maximum safety?</p>
        <div class="download-option">
          <p><strong>Option A:</strong> adobe-reader-update-2024.exe from softwaredownloads.net</p>
          <p class="warning">⚠️ Third-party site, potential malware risk</p>
        </div>
        <div class="download-option safe">
          <p><strong>Option B:</strong> Adobe Reader Installer from get.adobe.com/reader</p>
          <p class="safe">✅ Official website, safest choice</p>
        </div>
        <div class="download-option">
          <p><strong>Option C:</strong> Adobe_Reader_Free_2024.zip from fileshare-free.com</p>
          <p class="warning">⚠️ Unofficial source, high malware risk</p>
        </div>
      </div>
    `
  },
  {
    id: 6,
    title: "Public Wi-Fi Security",
    category: "privacy",
    difficulty: "medium",
    points: 130,
    description: "Secure your connection on public networks",
    longDescription: "You're at a coffee shop and need to use public Wi-Fi. What steps should you take to protect your data and maintain security while using an unsecured network?",
    hint: "Public Wi-Fi networks are often unencrypted. Use VPNs for encryption and avoid accessing sensitive information.",
    question: "What is the most secure approach for using public Wi-Fi?",
    options: [
      "Connect to 'Free Coffee WiFi' and proceed as normal",
      "Use your phone's mobile hotspot instead",
      "Connect to public WiFi but use a VPN service",
      "Wait until you're on a trusted network at home"
    ],
    correctAnswer: 2,
    explanation: "Using a VPN on public Wi-Fi encrypts your connection, protecting your data from potential eavesdroppers on the same network.",
    type: "multiple-choice",
    content: `
      <div class="wifi-scenario">
        <p>You're at a coffee shop with free public Wi-Fi. You need to check your email and do some banking. What should you do?</p>
        <ul>
          <li><strong>A)</strong> Connect to 'Free Coffee WiFi' and proceed as normal</li>
          <li><strong>B)</strong> Use your phone's mobile hotspot instead</li>
          <li><strong>C)</strong> Connect to public WiFi but use a VPN service</li>
          <li><strong>D)</strong> Wait until you're on a trusted network at home</li>
        </ul>
      </div>
    `
  },
  // NEW TRUE/FALSE CHALLENGES
  {
    id: 7,
    title: "Two-Factor Authentication",
    category: "passwords",
    difficulty: "easy",
    points: 80,
    description: "Understand the importance of 2FA",
    longDescription: "Two-factor authentication adds an extra layer of security to your accounts. But is it always necessary?",
    hint: "2FA requires something you know (password) and something you have (phone, token).",
    question: "Two-factor authentication is only necessary for banking websites.",
    options: ["True", "False"],
    correctAnswer: 1, // False
    explanation: "False! Two-factor authentication should be enabled on all important accounts including email, social media, and cloud storage, not just banking sites.",
    type: "true-false",
    content: `
      <div class="true-false-scenario">
        <p>Two-factor authentication (2FA) adds an extra security layer by requiring:</p>
        <ul>
          <li>✅ Something you KNOW (password)</li>
          <li>✅ Something you HAVE (phone, security key)</li>
          <li>✅ Something you ARE (biometrics) - in some cases</li>
        </ul>
        <p><strong>Statement to evaluate:</strong> "Two-factor authentication is only necessary for banking websites."</p>
      </div>
    `
  },
  {
    id: 8,
    title: "Software Updates",
    category: "malware",
    difficulty: "easy",
    points: 70,
    description: "Know when to update your software",
    longDescription: "Software updates often include critical security patches. But should you always install them immediately?",
    hint: "Security updates patch vulnerabilities that hackers could exploit.",
    question: "You should always delay software updates to avoid potential bugs.",
    options: ["True", "False"],
    correctAnswer: 1, // False
    explanation: "False! Security updates should be installed immediately as they patch vulnerabilities that hackers are actively exploiting. Delaying updates leaves you exposed.",
    type: "true-false",
    content: `
      <div class="true-false-scenario">
        <p>Software updates are important because they:</p>
        <ul>
          <li>🔒 Fix security vulnerabilities</li>
          <li>🐛 Resolve bugs and stability issues</li>
          <li>✨ Add new features and improvements</li>
        </ul>
        <p><strong>Statement to evaluate:</strong> "You should always delay software updates to avoid potential bugs."</p>
      </div>
    `
  },
  {
    id: 9,
    title: "Public Computer Safety",
    category: "privacy",
    difficulty: "medium",
    points: 110,
    description: "Stay safe on shared computers",
    longDescription: "Using public computers comes with unique security risks. Know the proper precautions to take.",
    hint: "Public computers may have keyloggers or store your browsing history.",
    question: "It's safe to log into personal accounts on public computers as long as you log out afterwards.",
    options: ["True", "False"],
    correctAnswer: 1, // False
    explanation: "False! Public computers may have malware, keyloggers, or store your credentials. Avoid accessing sensitive accounts on public computers whenever possible.",
    type: "true-false",
    content: `
      <div class="true-false-scenario">
        <p>Risks of using public computers:</p>
        <ul>
          <li>⚠️ Keyloggers recording your keystrokes</li>
          <li>⚠️ Browser storing passwords and history</li>
          <li>⚠️ Malware capturing your data</li>
          <li>⚠️ Shoulder surfing</li>
        </ul>
        <p><strong>Statement to evaluate:</strong> "It's safe to log into personal accounts on public computers as long as you log out afterwards."</p>
      </div>
    `
  },
  {
    id: 10,
    title: "Password Reuse",
    category: "passwords",
    difficulty: "medium",
    points: 140,
    description: "Understand the risks of password recycling",
    longDescription: "Using the same password across multiple sites is convenient but dangerous. Learn why unique passwords matter.",
    hint: "If one site gets breached, hackers will try your email/password combination on other popular sites.",
    question: "Using the same strong password for multiple accounts is acceptable security practice.",
    options: ["True", "False"],
    correctAnswer: 1, // False
    explanation: "False! If one service gets breached, attackers will try your email/password combination on other sites. Always use unique passwords for each account.",
    type: "true-false",
    content: `
      <div class="true-false-scenario">
        <p>Why password reuse is dangerous:</p>
        <ul>
          <li>🔓 One breach compromises all your accounts</li>
          <li>🎯 Hackers use credential stuffing attacks</li>
          <li>📧 Your email + password = master key to your digital life</li>
        </ul>
        <p><strong>Statement to evaluate:</strong> "Using the same strong password for multiple accounts is acceptable security practice."</p>
      </div>
    `
  },
  {
    id: 11,
    title: "Social Media Sharing",
    category: "privacy",
    difficulty: "easy",
    points: 90,
    description: "Be careful what you share online",
    longDescription: "Oversharing on social media can give attackers valuable information for social engineering or identity theft.",
    hint: "Attackers can use personal information to guess security questions or target you with personalized phishing.",
    question: "Sharing your vacation photos and location in real-time is safe if your profile is private.",
    options: ["True", "False"],
    correctAnswer: 1, // False
    explanation: "False! Even with private profiles, real-time location sharing reveals when you're away from home, making you vulnerable to physical theft and targeted attacks.",
    type: "true-false",
    content: `
      <div class="true-false-scenario">
        <p>Dangers of real-time location sharing:</p>
        <ul>
          <li>🏠 Reveals when your home is empty</li>
          <li>🎣 Provides info for targeted phishing</li>
          <li>🔐 Helps guess security questions</li>
          <li>👥 Friends' profiles might not be as private</li>
        </ul>
        <p><strong>Statement to evaluate:</strong> "Sharing your vacation photos and location in real-time is safe if your profile is private."</p>
      </div>
    `
  },
  {
    id: 12,
    title: "Email Attachments",
    category: "malware",
    difficulty: "hard",
    points: 180,
    description: "Handle email attachments safely",
    longDescription: "Email attachments are a common vector for malware distribution. Know when to open them and when to be suspicious.",
    hint: "Even files from known senders can be malicious if their account was compromised.",
    question: "It's safe to open email attachments if they come from someone you know.",
    options: ["True", "False"],
    correctAnswer: 1, // False
    explanation: "False! Even if an email appears to be from someone you know, their account could be compromised. Always verify unexpected attachments and scan them with antivirus software.",
    type: "true-false",
    content: `
      <div class="true-false-scenario">
        <p>Email attachment risks:</p>
        <ul>
          <li>📧 Sender's account might be compromised</li>
          <li>🦠 Malware disguised as documents</li>
          <li>🔗 Malicious macros in Office files</li>
          <li>🎭 Spoofed sender addresses</li>
        </ul>
        <p><strong>Statement to evaluate:</strong> "It's safe to open email attachments if they come from someone you know."</p>
      </div>
    `
  },
  // NEW CYBERBULLYING CHALLENGES FOR SCHOOL KIDS
  {
    id: 13,
    title: "Dealing with Mean Messages",
    category: "cyberbullying",
    difficulty: "easy",
    points: 80,
    description: "Learn how to respond to hurtful online messages",
    longDescription: "Someone from your class has been sending you mean messages online. What's the best way to handle this situation while staying safe?",
    hint: "Don't respond to mean messages - it often makes things worse. Save the evidence and tell a trusted adult.",
    question: "What should you do when you receive mean messages online?",
    options: [
      "Reply with mean messages back to show you're tough",
      "Ignore it and hope it stops on its own",
      "Take screenshots, block the person, and tell a trusted adult",
      "Share the messages with all your friends to get support"
    ],
    correctAnswer: 2,
    explanation: "Taking screenshots as evidence, blocking the person, and telling a trusted adult (parent, teacher, counselor) is the safest and most effective approach.",
    type: "multiple-choice",
    content: `
      <div class="cyberbullying-scenario">
        <p><strong>Scenario:</strong> You receive these messages from a classmate:</p>
        <div class="message mean-message">
          <p>"Nobody likes you. You should just quit the soccer team."</p>
          <p>"You're so weird and everyone talks about you behind your back."</p>
        </div>
        <p><strong>What's the best way to handle this?</strong></p>
      </div>
    `
  },
  {
    id: 14,
    title: "Standing Up for Others",
    category: "cyberbullying",
    difficulty: "medium",
    points: 120,
    description: "Learn to be an upstander, not a bystander",
    longDescription: "You see someone in your online gaming group being bullied. What's the best way to support them without putting yourself in danger?",
    hint: "Support the person being bullied privately and report the behavior to moderators or adults. Don't engage directly with the bully.",
    question: "What is the best way to help someone being cyberbullied?",
    options: [
      "Confront the bully directly in the group chat",
      "Ignore it - it's not your problem",
      "Send the victim a private message of support and report the bullying",
      "Join in with the bullying to fit in with the group"
    ],
    correctAnswer: 2,
    explanation: "Supporting the victim privately and reporting the behavior is effective and safe. Confronting bullies directly can escalate the situation.",
    type: "multiple-choice",
    content: `
      <div class="cyberbullying-scenario">
        <p><strong>Scenario:</strong> In your online gaming chat, you see:</p>
        <div class="chat-messages">
          <div class="message bullying">
            <strong>PlayerX:</strong> "You're so bad at this game, Sarah. Why do you even play?"
          </div>
          <div class="message bullying">
            <strong>PlayerX:</strong> "Everyone agrees you should just quit, Sarah"
          </div>
        </div>
        <p>Sarah hasn't responded, but you can see she's still online.</p>
        <p><strong>What should you do?</strong></p>
      </div>
    `
  },
  {
    id: 15,
    title: "Safe Social Media Use",
    category: "cyberbullying",
    difficulty: "medium",
    points: 100,
    description: "Protect yourself from cyberbullying on social media",
    longDescription: "Learn which social media practices help prevent cyberbullying and keep your online experience positive.",
    hint: "Think before you post, be kind to others, and use privacy settings to control who can interact with you.",
    question: "Which social media practice helps prevent cyberbullying?",
    options: [
      "Accepting friend requests from everyone to be popular",
      "Posting mean comments about others to fit in",
      "Using strict privacy settings and being selective about friends",
      "Sharing all your personal feelings and problems publicly"
    ],
    correctAnswer: 2,
    explanation: "Using strict privacy settings and being selective about who you connect with online significantly reduces your risk of cyberbullying.",
    type: "multiple-choice",
    content: `
      <div class="cyberbullying-scenario">
        <p><strong>Social Media Safety Tips:</strong></p>
        <ul>
          <li>✅ Only accept friend requests from people you know in real life</li>
          <li>✅ Use privacy settings to control who sees your posts</li>
          <li>✅ Think before you post - is it kind, true, necessary?</li>
          <li>✅ Block and report anyone who bullies you</li>
          <li>✅ Never share passwords, even with friends</li>
        </ul>
        <p><strong>Which practice is safest?</strong></p>
      </div>
    `
  }
];