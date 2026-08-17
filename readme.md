# Bulk Mail Sender

A web application designed to simplify the process of sending personalized bulk emails. By combining custom email templates with CSV data, this tool automatically replaces placeholders with user-specific information (such as names) and sends emails in bulk using **NodeMailer**.

## Features

- **Custom Template Engine:** Create email templates with placeholders.
- **CSV Integration:** Easily upload CSV files containing recipient data such as names and email addresses.
- **Dynamic Personalization:** Automatically extracts CSV data to fill placeholders in email templates.
- **Bulk Processing:** Efficiently handles sending large batches of emails.
- **Secure Backend:** Built with Node.js and Express.js for reliable performance.

## Tech Stack

| Category      | Technologies                  |
| ------------- | ----------------------------- |
| **Frontend**  | HTML5, CSS3, TypeScript       |
| **Backend**   | Node.js, Express.js           |
| **Database**  | SQL (MySQL, PostgreSQL, etc.) |
| **Libraries** | NodeMailer                    |

## Getting Started

### Prerequisites

Before running the application, make sure you have:

- Node.js installed on your machine.
- An SQL database such as MySQL or PostgreSQL.
- An email provider such as Gmail, SendGrid, or Mailgun with SMTP credentials.

### Installation

#### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/bulk-mail-sender.git
cd bulk-mail-sender
```

#### 2. Install Dependencies

```bash
npm install
```

#### 3. Configure Environment Variables

Create a `.env` file in the root directory and add the required configurations:

```env
DB_HOST=your_host
DB_USER=your_user
DB_PASS=your_password

SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your_email@example.com
SMTP_PASS=your_app_password
```

#### 4. Run the Application

```bash
npm start
```

## Usage

### 1. Login / Dashboard

Access the dashboard to create or select an email template.

### 2. Upload CSV

Upload a CSV file containing recipient information.

The CSV column names must match the placeholders used in your email template.

For example, if your email template contains:

```text
Hello {{name}},
```

Your CSV file should contain a corresponding `name` column:

```csv
name,email
John,john@example.com
Jane,jane@example.com
```

### 3. Preview & Send

Review the generated personalized emails and click **Send** to begin the bulk delivery process.

## Contributing

Contributions are welcome!

Feel free to:

- Submit a Pull Request.
- Open an Issue for bugs.
- Suggest new features or improvements.

## License

This project is licensed under the **MIT License**.
