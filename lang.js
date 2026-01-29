// js/lang.js

window.LANG_TEXT = {
  en: {
    chooseLanguage: "Choose Language",
    next: "Next",
    createTitle: "Create Your Wish",
    writeWishTitle: "Your New Year Wish",
    writeWish: "Write your wish...",
    addPhoto: "Add Your Photo",
    generate: "Generate My Red Packet",
    download: "Download Here",
    tapSave: "Tap to save "
  },

  mm: {
    chooseLanguage: "ဘာသာစကားရွေးပါ",
    next: "နောက်တစ်ဆင့်",
    createTitle: "ဆုတောင်းစာ ဖန်တီးပါ",
    writeWishTitle: "သင့်နှစ်သစ်ကူး ဆုတောင်းစာ",
    writeWish: "ဆုတောင်းစာရေးပါ...",
    addPhoto: "ဓာတ်ပုံထည့်ပါ",
    generate: "အနီရောင်အိတ် ဖန်တီးမယ်",
    download: "ဒီမှာဒေါင်းလုဒ်လုပ်မယ်",
    tapSave: "သိမ်းရန်နှိပ်ပါ"
  },

  dw: {
    chooseLanguage: "ဘာသာစကား ရွေးဘာ",
    next: "နွတ်ထပ်တစ်ဆင့်",
    createTitle: "ဆုတွန်းစာ လောက်ဘာ",
    writeWishTitle: "နှစ်သစ် ဆုတွန်းစာ",
    writeWish: "ဆုတွန်းစာရေးဘာ...",
    addPhoto: "ဓာတ်ပေါင် ထည့်ဘာ",
    generate: "အိနီဟား ဖန်တီးမယ်",
    download: "အယ်မှာဒေါင်းလုပ်လောက်မယ်",
    tapSave: "သီးရှင်ဟာအယ်မှာနှိ"
  },

  cn: {
    chooseLanguage: "选择语言",
    next: "下一步",
    createTitle: "创建祝福",
    writeWishTitle: "你的新年祝福",
    writeWish: "写下你的祝福...",
    addPhoto: "添加照片",
    generate: "生成红包",
    download: "下载动画",
    tapSave: "点击保存此动画"
  },

  jp: {
    chooseLanguage: "言語を選択",
    next: "次へ",
    createTitle: "願い事を作成",
    writeWishTitle: "新年の願い",
    writeWish: "願い事を書いてください...",
    addPhoto: "写真を追加",
    generate: "赤い封筒を作成",
    download: "アニメーションをダウンロード",
    tapSave: "タップして保存してください"
  }
};

/* ===============================
   APPLY LANGUAGE SAFELY (ALL PAGES)
================================ */

function applyLanguage() {
  const lang = localStorage.getItem("wishLang") || "en";
  const t = LANG_TEXT[lang] || LANG_TEXT.en;

  // helper: safely set text
  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el && value) el.innerText = value;
  };

  // helper: safely set placeholder
  const setPlaceholder = (id, value) => {
    const el = document.getElementById(id);
    if (el && value) el.placeholder = value;
  };

  /* ===== INDEX / CHOOSE PAGE ===== */
  setText("chooseLanguageTitle", t.chooseLanguage);
  setText("nextBtn", t.next);

  /* ===== CREATE PAGE ===== */
  setText("createTitle", t.createTitle);
  setText("writeWishTitle", t.writeWishTitle);
  setPlaceholder("wish", t.writeWish);
  setText("photoLabel", t.addPhoto);
  setText("generateBtn", t.generate);

  /* ===== OPEN PAGE ===== */
  setText("downloadText", t.download);
  setText("downloadHint", t.tapSave);
}

// run automatically after page load
document.addEventListener("DOMContentLoaded", applyLanguage);
