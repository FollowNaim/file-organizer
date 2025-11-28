const fs = require("fs");
const path = require("path");
const os = require("os");

const categories = {
  images: [".jpg", ".jpeg", ".png", ".gif", ".bmp", ".svg"],
  documents: [".pdf", ".doc", ".docx", ".txt", ".rtf"],
  videos: [".mp4", ".avi", ".mkv", ".mov", ".wmv"],
  audio: [".mp3", ".wav", ".flac", ".aac", ".ogg"],
  code: [".js", ".py", ".java", ".cpp", ".html", ".css"],
  archives: [".zip", ".rar", ".tar", ".gz", ".7z"],
  spreadsheets: [".xls", ".xlsx", ".csv"],
  others: [],
};
const testFiles = [
  "vacation.jpg",
  "report.pdf",
  "presentation.pptx",
  "music.mp3",
  "video.mp4",
  "script.js",
  "data.csv",
  "archive.zip",
  "photo.png",
  "notes.txt",
  "app.py",
  "movie.avi",
  "song.wav",
  "backup.tar.gz",
  "random.xyz",
  "nodejs.zip",
];

const sourceDir = path.join("./output", "messy-files");
const organizedDir = path.join("./output", "organized-files");

const getCategory = (file) => {
  const ext = path.extname(file).toLowerCase();
  for ([category, extensions] of Object.entries(categories)) {
    if (extensions.includes(ext)) {
      return category;
    }
  }
};

const initializeDirectories = () => {
  if (!fs.existsSync(sourceDir)) {
    console.log("source directory not found. creating it....");
    try {
      fs.mkdirSync(sourceDir, { recursive: true });
      console.log("source directory has been created!");
      testFiles.forEach((file) => {
        fs.writeFileSync(path.join(sourceDir, file), `Content of ${file}`);
      });
      console.log("messy files has been generated!");
    } catch (err) {
      console.log(err.message);
    }
  }
  console.log("source directory already exists!");

  if (!fs.existsSync(organizedDir)) {
    fs.mkdirSync(organizedDir, { recursive: true });

    Object.keys(categories).forEach((category) => {
      const categoryPath = path.join(organizedDir, category);
      if (!fs.existsSync(categoryPath)) {
        fs.mkdirSync(categoryPath, { recursive: true });
        console.log("organized directories not found! so created it!");
      }
    });
  }
};

initializeDirectories();
