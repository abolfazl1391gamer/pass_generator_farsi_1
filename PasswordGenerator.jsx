import { useEffect, useMemo, useState } from "react";

function PasswordGenerator() {
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [strength, setStrength] = useState("");
  const [passwordLength, setPasswordLength] = useState(16);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [copyMessage, setCopyMessage] = useState("");
  const [searchWebsite, setSearchWebsite] = useState("");
  const [lastGenerated, setLastGenerated] = useState("");

  const [savedPasswords, setSavedPasswords] = useState(() => {
    const data = localStorage.getItem("password-manager");
    return data ? JSON.parse(data) : [];
  });

  const [passwordHistory, setPasswordHistory] = useState(() => {
    const data = localStorage.getItem("password-history");
    return data ? JSON.parse(data) : [];
  });

  useEffect(() => {
    localStorage.setItem("password-manager", JSON.stringify(savedPasswords));
  }, [savedPasswords]);

  useEffect(() => {
    localStorage.setItem("password-history", JSON.stringify(passwordHistory));
  }, [passwordHistory]);

  const websites = [
    { value: "steam", name: "Steam", length: 16, upper: true, lower: true, number: true, symbol: true, description: "رمز پیشنهادی مناسب برای حساب Steam" },
    { value: "google", name: "Google", length: 16, upper: true, lower: true, number: true, symbol: false, description: "رمز مناسب برای حساب Google" },
    { value: "github", name: "GitHub", length: 20, upper: true, lower: true, number: true, symbol: true, description: "امنیت بالا برای برنامه نویسان" },
    { value: "instagram", name: "Instagram", length: 14, upper: true, lower: true, number: true, symbol: false, description: "رمز مناسب برای Instagram" },
    { value: "facebook", name: "Facebook", length: 14, upper: true, lower: true, number: true, symbol: false, description: "رمز مناسب برای Facebook" },
    { value: "discord", name: "Discord", length: 18, upper: true, lower: true, number: true, symbol: true, description: "امنیت بالا برای Discord" },
    { value: "epic", name: "Epic Games", length: 18, upper: true, lower: true, number: true, symbol: true, description: "رمز مناسب برای Epic Games" },
    { value: "riot", name: "Riot Games", length: 18, upper: true, lower: true, number: true, symbol: true, description: "رمز مناسب برای Riot" },
    { value: "ubisoft", name: "Ubisoft", length: 18, upper: true, lower: true, number: true, symbol: true, description: "رمز مناسب برای Ubisoft" },
    { value: "playstation", name: "PlayStation", length: 18, upper: true, lower: true, number: true, symbol: true, description: "رمز مناسب برای PlayStation" },
    { value: "xbox", name: "Xbox", length: 18, upper: true, lower: true, number: true, symbol: true, description: "رمز مناسب برای Xbox" },
    { value: "microsoft", name: "Microsoft", length: 18, upper: true, lower: true, number: true, symbol: true, description: "رمز مناسب برای Microsoft" },
    { value: "amazon", name: "Amazon", length: 20, upper: true, lower: true, number: true, symbol: true, description: "امنیت بالا برای Amazon" },
    { value: "paypal", name: "PayPal", length: 20, upper: true, lower: true, number: true, symbol: true, description: "امنیت بالا برای PayPal" },
    { value: "linkedin", name: "LinkedIn", length: 16, upper: true, lower: true, number: true, symbol: false, description: "رمز مناسب برای LinkedIn" },
    { value: "reddit", name: "Reddit", length: 16, upper: true, lower: true, number: true, symbol: false, description: "رمز مناسب برای Reddit" },
    { value: "tiktok", name: "TikTok", length: 16, upper: true, lower: true, number: true, symbol: false, description: "رمز مناسب برای TikTok" },
    { value: "yahoo", name: "Yahoo", length: 18, upper: true, lower: true, number: true, symbol: true, description: "رمز مناسب برای Yahoo" }
  ];

  const filteredWebsites = useMemo(() => {
    return websites.filter((site) =>
      site.name.toLowerCase().includes(searchWebsite.toLowerCase())
    );
  }, [searchWebsite]);

  const selectedWebsite = websites.find((item) => item.value === website);

  useEffect(() => {
    if (!selectedWebsite) return;
    setPasswordLength(selectedWebsite.length);
    setIncludeUppercase(selectedWebsite.upper);
    setIncludeLowercase(selectedWebsite.lower);
    setIncludeNumbers(selectedWebsite.number);
    setIncludeSymbols(selectedWebsite.symbol);
  }, [website]);

  const validateEmail = () => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const shuffleArray = (array) => {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array.join("");
  };

  const getStrengthLabel = (pass) => {
    let score = 0;
    if (pass.length >= 8) score += 20;
    if (pass.length >= 12) score += 20;
    if (pass.length >= 16) score += 15;
    if (/[A-Z]/.test(pass)) score += 15;
    if (/[a-z]/.test(pass)) score += 10;
    if (/[0-9]/.test(pass)) score += 10;
    if (/[^A-Za-z0-9]/.test(pass)) score += 10;

    if (score <= 40) return "ضعیف";
    if (score <= 65) return "متوسط";
    if (score <= 85) return "قوی";
    return "بسیار قوی";
  };

  const generatePassword = () => {
    if (!validateEmail()) {
      alert("لطفاً یک ایمیل معتبر وارد کنید.");
      return;
    }
    if (!website) {
      alert("ابتدا سایت موردنظر را انتخاب کنید.");
      return;
    }
    if (!includeUppercase && !includeLowercase && !includeNumbers && !includeSymbols) {
      alert("حداقل یک نوع کاراکتر را انتخاب کنید.");
      return;
    }

    const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lower = "abcdefghijklmnopqrstuvwxyz";
    const numbers = "0123456789";
    const symbols = "!@#$%^&*()_+-={}[]<>?";

    let allChars = "";
    let result = [];

    if (includeUppercase) {
      allChars += upper;
      result.push(upper[Math.floor(Math.random() * upper.length)]);
    }
    if (includeLowercase) {
      allChars += lower;
      result.push(lower[Math.floor(Math.random() * lower.length)]);
    }
    if (includeNumbers) {
      allChars += numbers;
      result.push(numbers[Math.floor(Math.random() * numbers.length)]);
    }
    if (includeSymbols) {
      allChars += symbols;
      result.push(symbols[Math.floor(Math.random() * symbols.length)]);
    }

    while (result.length < passwordLength) {
      result.push(allChars[Math.floor(Math.random() * allChars.length)]);
    }

    const finalPassword = shuffleArray(result);
    const finalStrength = getStrengthLabel(finalPassword);

    setPassword(finalPassword);
    setStrength(finalStrength);
    setLastGenerated(new Date().toLocaleString("fa-IR"));

    const historyItem = {
      id: Date.now(),
      website,
      password: finalPassword,
      length: finalPassword.length,
      strength: finalStrength,
      createdAt: new Date().toLocaleString("fa-IR")
    };
    setPasswordHistory((prev) => [historyItem, ...prev].slice(0, 50));
  };

  const copyPassword = async () => {
    if (!password) {
      alert("ابتدا رمز عبور تولید کنید.");
      return;
    }
    try {
      await navigator.clipboard.writeText(password);
      setCopyMessage("رمز عبور با موفقیت کپی شد.");
      setTimeout(() => {
        setCopyMessage("");
      }, 2500);
    } catch {
      alert("امکان کپی کردن وجود ندارد.");
    }
  };

  const savePassword = () => {
    if (!password) {
      alert("ابتدا رمز عبور تولید کنید.");
      return;
    }
    const newItem = {
      id: Date.now(),
      email,
      website,
      password,
      strength,
      createdAt: new Date().toLocaleString("fa-IR")
    };
    setSavedPasswords((prev) => [newItem, ...prev]);
  };

  const deletePassword = (id) => {
    setSavedPasswords(savedPasswords.filter((item) => item.id !== id));
  };

  const clearPasswords = () => {
    const confirmDelete = window.confirm("آیا از حذف تمام رمزهای ذخیره شده مطمئن هستید؟");
    if (!confirmDelete) return;
    setSavedPasswords([]);
  };

  const getStrengthColor = (label) => {
    switch (label) {
      case "ضعیف":
        return "#dc2626";
      case "متوسط":
        return "#d97706";
      case "قوی":
        return "#2563eb";
      case "بسیار قوی":
        return "#16a34a";
      default:
        return "#374151";
    }
  };

  const regeneratePassword = () => {
    generatePassword();
  };

  const copySavedPassword = async (text) => {
    await navigator.clipboard.writeText(text);
    setCopyMessage("رمز عبور کپی شد.");
    setTimeout(() => {
      setCopyMessage("");
    }, 2000);
  };

  const deleteHistoryItem = (id) => {
    setPasswordHistory(passwordHistory.filter((item) => item.id !== id));
  };

  const clearHistory = () => {
    const confirmDelete = window.confirm("آیا از حذف کامل تاریخچه رمزهای تولید شده مطمئن هستید؟");
    if (!confirmDelete) return;
    setPasswordHistory([]);
  };

  const topSiteName = useMemo(() => {
    if (passwordHistory.length === 0) return "—";
    const counts = {};
    passwordHistory.forEach((item) => {
      counts[item.website] = (counts[item.website] || 0) + 1;
    });
    const topValue = Object.keys(counts).reduce(
      (a, b) => (counts[a] > counts[b] ? a : b)
    );
    return websites.find((site) => site.value === topValue)?.name || "—";
  }, [passwordHistory]);

  const strongCount = useMemo(() => {
    return passwordHistory.filter(
      (item) => item.strength === "قوی" || item.strength === "بسیار قوی"
    ).length;
  }, [passwordHistory]);

  const averageLength = useMemo(() => {
    if (passwordHistory.length === 0) return 0;
    const total = passwordHistory.reduce((sum, item) => sum + item.length, 0);
    return Math.round(total / passwordHistory.length);
  }, [passwordHistory]);

  return (
    <div className="wrapper">
      <div className="info-box">
        <h2>اطلاعات حساب</h2>

        <p className="info-description">
          اطلاعات حساب خود را وارد کنید و سایت موردنظر را انتخاب نمایید.
        </p>

        <label>ایمیل</label>
        <input
          type="email"
          placeholder="example@gmail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {email !== "" && !validateEmail() && (
          <small className="error-text">ایمیل وارد شده معتبر نیست.</small>
        )}

        <label>جستجوی سایت</label>
        <input
          type="text"
          placeholder="نام سایت..."
          value={searchWebsite}
          onChange={(e) => setSearchWebsite(e.target.value)}
        />

        <label>انتخاب سایت</label>
        <select value={website} onChange={(e) => setWebsite(e.target.value)}>
          <option value="">انتخاب سایت</option>
          {filteredWebsites.map((site) => (
            <option key={site.value} value={site.value}>
              {site.name}
            </option>
          ))}
        </select>

        {selectedWebsite && (
          <div className="site-card">
            <h3>{selectedWebsite.name}</h3>
            <p>{selectedWebsite.description}</p>

            <div className="site-details">
              <span>طول پیشنهادی : {selectedWebsite.length} کاراکتر</span>
              <span>حروف بزرگ : {selectedWebsite.upper ? "فعال" : "غیرفعال"}</span>
              <span>حروف کوچک : {selectedWebsite.lower ? "فعال" : "غیرفعال"}</span>
              <span>اعداد : {selectedWebsite.number ? "فعال" : "غیرفعال"}</span>
              <span>کاراکتر خاص : {selectedWebsite.symbol ? "فعال" : "غیرفعال"}</span>
            </div>
          </div>
        )}

        <label>طول رمز عبور</label>
        <input
          type="range"
          min="8"
          max="32"
          value={passwordLength}
          onChange={(e) => setPasswordLength(Number(e.target.value))}
        />

        <div className="length-box">
          <span>حداقل</span>
          <strong>{passwordLength} کاراکتر</strong>
          <span>حداکثر</span>
        </div>

        <div className="options">
          <label className="check-item">
            <input
              type="checkbox"
              checked={includeUppercase}
              onChange={(e) => setIncludeUppercase(e.target.checked)}
            />
            حروف بزرگ انگلیسی
          </label>

          <label className="check-item">
            <input
              type="checkbox"
              checked={includeLowercase}
              onChange={(e) => setIncludeLowercase(e.target.checked)}
            />
            حروف کوچک انگلیسی
          </label>

          <label className="check-item">
            <input
              type="checkbox"
              checked={includeNumbers}
              onChange={(e) => setIncludeNumbers(e.target.checked)}
            />
            اعداد
          </label>

          <label className="check-item">
            <input
              type="checkbox"
              checked={includeSymbols}
              onChange={(e) => setIncludeSymbols(e.target.checked)}
            />
            کاراکترهای خاص
          </label>
        </div>
      </div>

      <div className="container">
        <h1>تولید کننده رمز عبور حرفه‌ای</h1>

        <p className="welcome-text">
          ابتدا اطلاعات حساب را وارد کنید، سپس تنظیمات دلخواه را انتخاب کرده و در
          نهایت روی دکمه «تولید رمز عبور» کلیک کنید.
        </p>

        <label>رمز عبور تولید شده</label>
        <input type="text" value={password} placeholder="هنوز رمزی تولید نشده است..." readOnly />

        {copyMessage && <div className="copy-message">{copyMessage}</div>}

        <div className="strength-box">
          <span>قدرت رمز عبور</span>
          <strong style={{ color: getStrengthColor(strength) }}>{strength || "نامشخص"}</strong>
        </div>

        <div className="password-info">
          <p>طول رمز : {password.length} کاراکتر</p>
          <p>آخرین تولید : {lastGenerated || "هنوز تولید نشده"}</p>
        </div>

        <div className="buttons">
          <button className="generate-btn" onClick={generatePassword}>
            تولید رمز عبور
          </button>

          <button className="copy-btn" onClick={copyPassword}>
            کپی رمز
          </button>

          <button className="save-btn" onClick={savePassword}>
            ذخیره رمز
          </button>

          <button className="generate-btn" onClick={regeneratePassword}>
            تولید مجدد
          </button>
        </div>

        {savedPasswords.length > 0 && (
          <div className="saved-passwords">
            <div className="saved-header">
              <h2>رمزهای ذخیره شده</h2>
              <button className="clear-btn" onClick={clearPasswords}>
                حذف همه
              </button>
            </div>

            <table>
              <thead>
                <tr>
                  <th>سایت</th>
                  <th>ایمیل</th>
                  <th>رمز عبور</th>
                  <th>قدرت</th>
                  <th>تاریخ</th>
                  <th>عملیات</th>
                </tr>
              </thead>
              <tbody>
                {savedPasswords.map((item) => (
                  <tr key={item.id}>
                    <td>{websites.find((site) => site.value === item.website)?.name}</td>
                    <td>{item.email}</td>
                    <td className="saved-password">{item.password}</td>
                    <td>{item.strength}</td>
                    <td>{item.createdAt}</td>
                    <td>
                      <button
                        className="table-copy-btn"
                        onClick={() => copySavedPassword(item.password)}
                      >
                        کپی
                      </button>

                      <button
                        className="table-delete-btn"
                        onClick={() => deletePassword(item.id)}
                      >
                        حذف
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* بخشی که قبلاً خالی بود: خلاصه آماری + جدول کامل رمزهای تولید شده */}
      <div className="history-table-box">
        <h2>گزارش رمزهای تولید شده</h2>

        <p className="info-description">
          خلاصه‌ای از رمزهایی که تا الان تولید کرده‌اید، به همراه جدول کامل آن‌ها.
        </p>

        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-label">تعداد کل تولید شده</span>
            <strong className="stat-value">{passwordHistory.length}</strong>
          </div>

          <div className="stat-card">
            <span className="stat-label">رمزهای قوی و بسیار قوی</span>
            <strong className="stat-value">{strongCount}</strong>
          </div>

          <div className="stat-card">
            <span className="stat-label">میانگین طول رمز</span>
            <strong className="stat-value">{averageLength}</strong>
          </div>

          <div className="stat-card">
            <span className="stat-label">پراستفاده‌ترین سایت</span>
            <strong className="stat-value stat-value-text">{topSiteName}</strong>
          </div>
        </div>

        <div className="saved-header">
          <h2>لیست رمزهای تولید شده</h2>
          {passwordHistory.length > 0 && (
            <button className="clear-btn" onClick={clearHistory}>
              حذف همه
            </button>
          )}
        </div>

        {passwordHistory.length === 0 ? (
          <p className="empty-history">
            هنوز هیچ رمزی تولید نشده است. پس از تولید رمز، اینجا نمایش داده می‌شود.
          </p>
        ) : (
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>برنامه / سایت</th>
                  <th>تاریخ تولید</th>
                  <th>طول رمز</th>
                  <th>قدرت</th>
                  <th>رمز عبور</th>
                  <th>عملیات</th>
                </tr>
              </thead>
              <tbody>
                {passwordHistory.map((item) => (
                  <tr key={item.id}>
                    <td>{websites.find((site) => site.value === item.website)?.name || "نامشخص"}</td>
                    <td>{item.createdAt}</td>
                    <td>{item.length} کاراکتر</td>
                    <td style={{ color: getStrengthColor(item.strength), fontWeight: "bold" }}>
                      {item.strength}
                    </td>
                    <td className="saved-password">{item.password}</td>
                    <td>
                      <button
                        className="table-copy-btn"
                        onClick={() => copySavedPassword(item.password)}
                      >
                        کپی
                      </button>

                      <button
                        className="table-delete-btn"
                        onClick={() => deleteHistoryItem(item.id)}
                      >
                        حذف
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="about-project">
        <section className="about-card">
          <h2>درباره پروژه</h2>
          <p>
            این پروژه یک Password Generator حرفه‌ای است که با React ساخته شده است.
            هدف آن تولید رمزهای عبور امن، تصادفی و مناسب برای سرویس‌های مختلف مانند
            Steam، Google، GitHub، Discord، PayPal و بسیاری از سایت‌های دیگر است.
          </p>
        </section>

        <section className="about-card">
          <h2>امکانات پروژه</h2>
          <ul>
            <li>تولید رمز عبور کاملاً تصادفی</li>
            <li>انتخاب طول رمز عبور</li>
            <li>فعال یا غیرفعال کردن اعداد</li>
            <li>فعال یا غیرفعال کردن حروف بزرگ</li>
            <li>فعال یا غیرفعال کردن حروف کوچک</li>
            <li>فعال یا غیرفعال کردن کاراکترهای خاص</li>
            <li>ذخیره رمزها در مرورگر</li>
            <li>کپی سریع رمز عبور</li>
            <li>نمایش قدرت رمز</li>
            <li>پشتیبانی از چندین سایت معروف</li>
          </ul>
        </section>

        <section className="about-card">
          <h2>امنیت</h2>
          <p>
            تمامی رمزهای عبور داخل مرورگر شما تولید می‌شوند و هیچ اطلاعاتی برای هیچ
            سروری ارسال نمی‌شود. همچنین اطلاعات ذخیره شده فقط داخل مرورگر قرار
            می‌گیرند.
          </p>
        </section>

        <section className="about-card">
          <h2>تکنولوژی های استفاده شده</h2>
          <div className="tech-list">
            <span>React</span>
            <br />
            <span>JavaScript</span>
            <br />
            <span>HTML</span>
            <br />
            <span>CSS</span>
          </div>
        </section>
      </div>
    </div>
  );
}

export default PasswordGenerator;