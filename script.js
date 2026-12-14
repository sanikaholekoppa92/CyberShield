function checkMessage() {

    const message = document.getElementById("message")
        .value.toLowerCase().trim();

    const result = document.getElementById("result");

    if (message === "") {
        result.innerHTML = "<h3>Please enter a message!</h3>";
        return;
    }

    const tests = [
        {
            name: "PHISHING ATTACK",
            patterns: [
                /verify your account/,
                /secure your account/,
                /login credentials/,
                /confirm your password/,
                /account suspended/,
                /account blocked/,
                /provide your password/,
                /verification process/
            ]
        },

        {
            name: "SUSPICIOUS URL",
            patterns: [
                /bit\.ly/,
                /tinyurl/,
                /t\.co/,
                /free gift.*https?:\/\//,
                /claim.*prize.*https?:\/\//,
                /click here.*https?:\/\//
            ]
        },

        {
            name: "DIGITAL ARREST SCAM",
            patterns: [
                /digital arrest/,
                /arrest warrant/,
                /you will be arrested/,
                /cyber crime department/,
                /national cyber crime/,
                /police case/,
                /money laundering/,
                /cyber crime investigation/
            ]
        },

        {
            name: "MALICIOUS APPLICATION",
            patterns: [
                /install apk/,
                /download apk/,
                /install this application/,
                /allow remote access/,
                /remote control/,
                /screen sharing application/,
                /unknown application/
            ]
        },

        {
            name: "OTP AND BANKING FRAUD",
            patterns: [
                /share your otp/,
                /send otp/,
                /share your pin/,
                /upi pin/,
                /atm pin/,
                /bank details/,
                /transfer money/,
                /share your password/
            ]
        }
    ];

    let detected = [];

    // Check all five suspicious message categories
    tests.forEach(test => {

        const found = test.patterns.some(pattern =>
            pattern.test(message)
        );

        if (found) {
            detected.push(test.name);
        }

    });

    // Check additional scam indicators
    const extraWarnings = [
        /verification fee/,
        /pay.*fee/,
        /avoid further complications/,
        /immediately/,
        /urgent/,
        /final warning/,
        /within 24 hours/
    ];

    const extraDetected = extraWarnings.some(pattern =>
        pattern.test(message)
    );

    // Demonstration scoring:
    // Any recognized suspicious category = 100/100
    let score = detected.length > 0 ? 100 : 0;

    // Include payment and urgency warnings
    if (extraDetected && detected.length === 0) {
        score = 100;
        detected.push("SUSPICIOUS PAYMENT OR THREAT WARNING");
    }

    let level = score === 100 ? "HIGH RISK" : "NO KNOWN WARNING SIGNS";

    let advice = score === 100
        ? "Do not click suspicious links, share OTPs, transfer money or install unknown applications. Verify the sender independently."
        : "No matching warning patterns were detected. Always verify unknown messages.";

    result.innerHTML = `
        <h2>🔍 SCAN RESULTS</h2>

        <h2>RISK SCORE: ${score}/100</h2>

        <h3>RISK LEVEL: ${level}</h3>

        <h3>DETECTED WARNINGS:</h3>

        ${
            detected.length > 0
            ? detected.map(item => `<p>⚠️ ${item} DETECTED</p>`).join("")
            : "<p>No known suspicious category detected.</p>"
        }

        <h3>SAFETY ADVICE:</h3>

        <p>${advice}</p>

        <p><b>Detection categories:</b> 5</p>

        <p><b>Note:</b> This is a demonstration scoring system.
        100/100 means a warning pattern matched, not a
        scientifically measured 100% probability of fraud.</p>
    `;
}