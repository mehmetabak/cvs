# CVS 📅

[![View on Vercel](https://vercel.com/button)](https://calendar.mehmetabak.space/)

<p align="center">
  <a href="https://cvs-app.vercel.app/" target="_blank">
    <img src="./misc/preview.png" alt="CVS App Demo" width="100%" style="border-radius: 12px;"/>
  </a>
</p>

🎓 **CVS (Course View System)** is a web-based utility designed to bridge the gap between traditional university Excel schedules and modern digital calendars. It parses complex semester schedules and converts them into manageable formats for your phone and smartwatch.

Our goal is to eliminate the manual entry of classes and help students organize their academic life with just a few clicks.

## ✨ Features

- **Excel to Calendar Conversion:** Instantly transforms university-formatted `.xlsx` files into standard `.ics` calendar files.
- **Smart Parsing Logic:**
  - **Auto-Detection:** Automatically identifies dates, times, topics, and instructors based on column headers like "GÜN", "SAAT", and "KONU".
  - **Clean Output:** Filters out lunch breaks ("Öğle Arası") and empty slots automatically.
- **Multi-Sheet Support:** Reads multiple sheets (Kurullar) from a single Excel file and allows you to select which specific term/committee you want to export.
- **Live Preview:** View your parsed schedule in a modern, dark-themed list before downloading.
- **Drag & Drop Upload:** Drop an `.xlsx` or `.pdf` schedule onto the upload area, or choose it with the file picker.
- **Custom Excel Mapping:** For unfamiliar spreadsheet layouts, select the header row and map date, time, topic, and instructor columns manually.
- **Turkish and English UI:** Switch languages with the button in the page header; calendar dates and interface labels follow the selected language.
- **Universal Compatibility:** The generated `.ics` files work seamlessly with **Apple Calendar (iOS/macOS)**, **Google Calendar**, and **Outlook**.

## 🛠️ Usage

Converting your schedule is incredibly simple:

1.  **Upload File:** Click the upload area or drop your university schedule (`.xlsx` or `.pdf`) there.
2.  **Process:** Click the **`İşle`** button to parse the file.
3.  **Select Term:** Choose the specific "Kurul" (Committee/Term) you want to add to your calendar from the tabs provided.
4.  **Review & Download:** Check the preview panel on the right. If everything looks good, click the **`İndir`** button to save the `.ics` file.
5.  **Language (optional):** Use the **English / Turkish** button in the header to change the interface language.
6.  **Import:** Open the downloaded file on your phone or computer to add all events to your calendar instantly.

## 💡 Upcoming Features & Enhancements

This project is under continuous development to support more university formats. Here is our roadmap:

- **Direct API Integration:** Sync directly with Google Calendar without downloading a file.
- **Mobile App:** A native wrapper for iOS and Android.
- [x] **English UI Support:** Multi-language support for the user interface.

Direct Google Calendar sync requires an OAuth client and consent flow; the mobile app also needs a separate platform project.

## 🤝 Contributing

Contributions to this project are welcome! If you want to add support for a different university format or improve the parser, please fork the repository.

1.  Fork the Project.
2.  Create your Feature Branch (`git checkout -b feature/SmartParser`).
3.  Commit your Changes (`git commit -m 'Add support for new column layout'`).
4.  Push to the Branch (`git push origin feature/SmartParser`).
5.  Open a Pull Request.

## 🔧 Tech Stack

This project was brought to life with these amazing technologies:

- **React:** For building the interactive user interface.
- **`@e965/xlsx`:** For SheetJS-compatible Excel parsing with patched security dependencies.
- **Tailwind CSS:** For the modern, responsive, and dark-mode styling.
- **Vite:** For development and production builds.
- **Lucide React:** For beautiful and consistent iconography.

## Testing

Run the unit tests with `npm test` and create a production build with `npm run build`.

## 📄 License

This project is licensed under the MIT License - see the `LICENSE` file for details.
