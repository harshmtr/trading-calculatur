function calculate() {

    let buy = parseFloat(document.getElementById("buy").value);
    let sell = parseFloat(document.getElementById("sell").value);
    let stoch = parseFloat(document.getElementById("stoch").value);
    let fibo = parseFloat(document.getElementById("fibo").value);

    if (isNaN(buy) || isNaN(sell) || isNaN(stoch)) {
        alert("Enter all values ❌");
        return;
    }

    // 📊 Signal Formula
    let signal = (buy - sell) * (stoch / 100) * 0.618;

    let net = buy - sell;
    let isGolden = (fibo == 0.618 || fibo == 0.786);

    let decision = "";
    let decisionClass = "";

    // 🟢 BUY LOGIC
    if (signal > 3 && stoch < 20 && isGolden) {
        decision = "🟢 STRONG BUY";
        decisionClass = "buy";
    } 
    else if (signal > 2 && stoch < 30) {
        decision = "🟡 BUY (Wait Confirmation)";
        decisionClass = "buy";
    }

    // 🔴 SELL LOGIC
    else if (signal < -3 && stoch > 80 && isGolden) {
        decision = "🔴 STRONG SELL";
        decisionClass = "sell";
    } 
    else if (signal < -2 && stoch > 70) {
        decision = "🟠 SELL (Wait Confirmation)";
        decisionClass = "sell";
    }

    // ⚪ WAIT
    else {
        decision = "⚪ NO TRADE";
        decisionClass = "wait";
    }

    // 📊 Fibonacci Label
    let fiboText = "";
    if (isGolden) {
        fiboText = "🔥 Golden Zone (High Reversal Chance)";
    } else if (fibo == 0.5) {
        fiboText = "⚖️ Neutral Zone";
    } else {
        fiboText = "🔹 Weak Zone";
    }

    document.getElementById("fiboLabel").innerText = fiboText;

    let decisionElement = document.getElementById("decision");
    decisionElement.innerText = decision;
    decisionElement.className = decisionClass;
}