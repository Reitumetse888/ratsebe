import React from 'react';
import LearningModule from '../components/Learning/LearningModule';

const Learn = ({ challenges }) => {
  const learningModules = [
    {
      id: 1,
      title: "Phishing Awareness",
      icon: "🎣",
      description: "Learn to identify and avoid phishing attempts",
      content: `
        <h3>What is Phishing?</h3>
        <p>Phishing is a cyber attack that uses disguised email as a weapon. The goal is to trick the email recipient into believing that the message is something they want or need — a request from their bank, for instance, or a note from someone in their company — and to click a link or download an attachment.</p>
        
        <h3>Common Phishing Red Flags:</h3>
        <ul>
          <li><strong>Urgent or threatening language:</strong> "Your account will be closed!" or "Immediate action required!"</li>
          <li><strong>Suspicious sender addresses:</strong> Check if the email domain matches the official company domain</li>
          <li><strong>Generic greetings:</strong> "Dear Customer" instead of your actual name</li>
          <li><strong>Mismatched URLs:</strong> Hover over links to see the actual destination</li>
          <li><strong>Spelling and grammar mistakes:</strong> Professional companies proofread their communications</li>
          <li><strong>Requests for personal information:</strong> Legitimate companies don't ask for passwords via email</li>
        </ul>

        <h3>Protection Tips:</h3>
        <ul>
          <li>Never click on suspicious links</li>
          <li>Verify unexpected requests by contacting the company directly</li>
          <li>Use multi-factor authentication</li>
          <li>Keep your software updated</li>
        </ul>
      `
    },
    {
      id: 2,
      title: "Password Security",
      icon: "🔐",
      description: "Create and manage strong passwords",
      content: `
        <h3>Why Strong Passwords Matter:</h3>
        <p>Weak passwords are one of the most common security vulnerabilities. Cybercriminals use automated tools that can guess weak passwords in seconds.</p>
        
        <h3>Strong Password Principles:</h3>
        <ul>
          <li><strong>Length matters:</strong> Use at least 12 characters (longer is better)</li>
          <li><strong>Complexity:</strong> Mix uppercase, lowercase, numbers, and symbols</li>
          <li><strong>Avoid common patterns:</strong> Don't use "password123", "qwerty", or sequential numbers</li>
          <li><strong>No personal information:</strong> Avoid names, birthdays, or common words</li>
          <li><strong>Uniqueness:</strong> Use different passwords for different accounts</li>
        </ul>

        <h3>Password Manager Benefits:</h3>
        <ul>
          <li>Generate strong, unique passwords for all accounts</li>
          <li>Store passwords securely in an encrypted vault</li>
          <li>Auto-fill passwords across devices</li>
          <li>Alert you about compromised passwords</li>
        </ul>

        <h3>Better than Passwords: Passphrases</h3>
        <p>Consider using passphrases - longer combinations of words that are easy to remember but hard to crack. Example: <code>Correct-Horse-Battery-Staple-42!</code></p>
      `
    },
    {
      id: 3,
      title: "Social Engineering Defense",
      icon: "👥",
      description: "Recognize and resist manipulation attempts",
      content: `
        <h3>What is Social Engineering?</h3>
        <p>Social engineering is the psychological manipulation of people into performing actions or divulging confidential information. It's essentially a fancy term for hacking the human element.</p>
        
        <h3>Common Social Engineering Tactics:</h3>
        <ul>
          <li><strong>Pretexting:</strong> Creating a fake scenario to obtain information</li>
          <li><strong>Phishing:</strong> Fraudulent emails requesting sensitive information</li>
          <li><strong>Baiting:</strong> Offering something enticing to lure victims</li>
          <li><strong>Quid pro quo:</strong> Offering a benefit in exchange for information</li>
          <li><strong>Tailgating:</strong> Following someone into a restricted area</li>
        </ul>

        <h3>Defense Strategies:</h3>
        <ul>
          <li><strong>Verify identity:</strong> Always confirm who you're talking to</li>
          <li><strong>Question urgency:</strong> Real emergencies are rare</li>
          <li><strong>Don't trust, verify:</strong> Check information through official channels</li>
          <li><strong>Limit information sharing:</strong> Share only what's necessary</li>
          <li><strong>Report suspicious activity:</strong> Tell your IT department or manager</li>
        </ul>

        <h3>Remember:</h3>
        <p>Legitimate IT support will NEVER ask for your password. If someone does, it's a red flag!</p>
      `
    },
    {
      id: 4,
      title: "Cyberbullying Prevention",
      icon: "🚫",
      description: "Understand, prevent, and respond to cyberbullying",
      content: `
        <h3>What is Cyberbullying?</h3>
        <p>Cyberbullying is the use of digital technology to harass, threaten, embarrass, or target another person. It can happen through social media, text messages, emails, online forums, and gaming platforms.</p>
        
        <h3>Common Forms of Cyberbullying:</h3>
        <ul>
          <li><strong>Harassment:</strong> Sending offensive, rude, and insulting messages</li>
          <li><strong>Denigration:</strong> Spreading rumors or posting false information</li>
          <li><strong>Impersonation:</strong> Pretending to be someone else to damage their reputation</li>
          <li><strong>Outing:</strong> Sharing someone's secrets or personal information</li>
          <li><strong>Exclusion:</strong> Intentionally leaving someone out of online groups</li>
          <li><strong>Cyberstalking:</strong> Repeated, intense harassment and denigration</li>
        </ul>

        <h3>If You're Being Cyberbullied:</h3>
        <ul>
          <li><strong>Don't respond:</strong> Bullies often want attention and reaction</li>
          <li><strong>Save evidence:</strong> Take screenshots of messages, posts, and emails</li>
          <li><strong>Block the bully:</strong> Use platform blocking features immediately</li>
          <li><strong>Report it:</strong> Report to platform moderators, school authorities, or parents</li>
          <li><strong>Talk to someone:</strong> Reach out to trusted adults, friends, or counselors</li>
          <li><strong>Protect your accounts:</strong> Use strong passwords and privacy settings</li>
        </ul>

        <h3>How to Help Someone Being Cyberbullied:</h3>
        <ul>
          <li><strong>Listen and support:</strong> Let them know they're not alone</li>
          <li><strong>Don't share the content:</strong> Forwarding bullying content makes it worse</li>
          <li><strong>Report it:</strong> Help them report to appropriate authorities</li>
          <li><strong>Encourage professional help:</strong> Suggest talking to counselors if needed</li>
          <li><strong>Be an upstander:</strong> Speak out against bullying when you see it</li>
        </ul>

        <h3>Prevention Tips:</h3>
        <ul>
          <li>Think before you post - once online, always online</li>
          <li>Use privacy settings to control who sees your content</li>
          <li>Never share passwords, even with friends</li>
          <li>Keep personal information private</li>
          <li>Be kind online - treat others with respect</li>
        </ul>

        <h3>Emergency Resources:</h3>
        <ul>
          <li><strong>National Suicide Prevention Lifeline:</strong> 1-800-273-8255</li>
          <li><strong>Crisis Text Line:</strong> Text HOME to 741741</li>
          <li><strong>StopBullying.gov:</strong> Official U.S. government anti-bullying resources</li>
          <li><strong>Your School Counselor:</strong> Always available to help</li>
        </ul>

        <p><strong>Remember:</strong> You are not alone, and it's not your fault. Help is always available.</p>
      `
    }
  ];

  return (
    <div className="learn-page">
      <div className="page-header">
        <h1>Learning Center</h1>
        <p>Build your cybersecurity knowledge before tackling challenges. Knowledge is your best defense!</p>
        {/* Added cybersecurity book link */}
        <a 
          href="https://www.pdfdrive.com/cybersecurity-books.html" 
          target="_blank" 
          rel="noopener noreferrer"
          className="book-link"
          style={{display: 'inline-block', marginTop: '10px', color: '#007bff', textDecoration: 'none'}}
        >
          📚 Explore More Cybersecurity Books
        </a>
      </div>

      <div className="learning-modules">
        {learningModules.map(module => (
          <LearningModule key={module.id} module={module} />
        ))}
      </div>

      <div className="practice-section">
        <h2>Ready to Practice?</h2>
        <p>Apply what you've learned in our interactive challenges and test your skills</p>
        <div className="challenge-previews">
          {challenges.slice(0, 3).map(challenge => (
            <div key={challenge.id} className="preview-card">
              <h4>{challenge.title}</h4>
              <p>{challenge.description}</p>
              <span className="difficulty">{challenge.difficulty}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Learn;