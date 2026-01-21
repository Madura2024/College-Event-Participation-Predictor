document.getElementById('predictorForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const eventType = document.getElementById('eventType').value;
    const pastParticipation = parseInt(document.getElementById('pastParticipation').value);
    const deptStrength = parseInt(document.getElementById('deptStrength').value);

    // Weights for different event types
    const weights = {
        technical: 1.1,
        cultural: 1.4,
        sports: 1.25,
        seminar: 1.05
    };

    // Base calculation logic
    // Weighted average of past participation and department potential
    const weight = weights[eventType] || 1;
    const potentialFactor = 0.3; // 30% of department strength as a base reachable audience

    let expectedTurnout = (pastParticipation * 0.7) + (deptStrength * potentialFactor);
    expectedTurnout = Math.round(expectedTurnout * weight);

    // Add random variability for "AI feeling" (+/- 5%)
    const variance = expectedTurnout * 0.05 * (Math.random() * 2 - 1);
    expectedTurnout = Math.round(expectedTurnout + variance);

    // Caps
    if (expectedTurnout > deptStrength * 1.5) expectedTurnout = Math.round(deptStrength * 1.5);

    // UI Updates
    const turnoutCard = document.getElementById('turnoutResult');
    const resourceCard = document.getElementById('resourceResult');
    const turnoutValue = turnoutCard.querySelector('.result-value');
    const turnoutTrend = document.getElementById('turnoutTrend');
    const resourceList = document.getElementById('resourceList');

    // Clear animations
    turnoutCard.classList.remove('visible');
    resourceCard.classList.remove('visible');

    setTimeout(() => {
        turnoutValue.innerText = expectedTurnout;

        // Trend logic
        if (expectedTurnout > pastParticipation) {
            turnoutTrend.innerText = '↑ ' + Math.round(((expectedTurnout - pastParticipation) / pastParticipation) * 100) + '% growth against average';
            turnoutTrend.style.color = '#10b981';
        } else {
            turnoutTrend.innerText = '↓ Consistent with past trends';
            turnoutTrend.style.color = '#94a3b8';
        }

        // Resource Suggestions
        let resources = [];
        if (expectedTurnout < 100) {
            resources = [
                'Small Seminar Hall (120 capacity)',
                'Standard PA System',
                'Light Refreshments (120 units)',
                '2 Student Volunteers'
            ];
        } else if (expectedTurnout < 300) {
            resources = [
                'Main Auditorium (Sector B)',
                'Dual Projector Setup',
                'Catering for 350 people',
                '8 Student Volunteers',
                'On-site registration desk'
            ];
        } else {
            resources = [
                'Central Open Grounds / Grand Hall',
                'Professional Sound & Stage Lighting',
                'Full Buffet Service',
                '20+ Volunteer Team',
                'Security & Crowd Management Personnel'
            ];
        }

        // Add specific resources based on type
        if (eventType === 'technical') resources.push('High-speed Wi-Fi Access Points');
        if (eventType === 'sports') resources.push('Medical/First-Aid Standby');

        resourceList.innerHTML = resources.map(res => `<li class="resource-item">${res}</li>`).join('');

        // Show cards with animation
        turnoutCard.classList.add('visible');
        setTimeout(() => {
            resourceCard.classList.add('visible');
        }, 150);
    }, 300);
});
