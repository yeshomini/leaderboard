/**
 * Sales Leaderboard JavaScript
 * 
 * INSTRUCTIONS FOR UPDATING DATA:
 * 1. Update the 'sdr-data.csv' file in the same folder as this HTML file
 * 2. CSV format should have columns: Name,Conversations,Pitches,Meetings Booked
 * 3. Example row: John Smith,25,15,8
 * 4. Refresh the page to see updated leaderboard
 * 
 * SCORING SYSTEM:
 * - Conversations: 1 point each
 * - Pitches: 3 points each  
 * - Meetings Booked: 5 points each
 */

class SalesLeaderboard {
    constructor() {
        this.csvFileName = 'sdr-data.csv';
        this.loadingElement = document.getElementById('loading');
        this.errorElement = document.getElementById('error');
        this.leaderboardElement = document.getElementById('leaderboard');
        this.tableBody = document.getElementById('leaderboard-body');
        
        this.init();
    }

    async init() {
        try {
            await this.loadCSVData();
        } catch (error) {
            console.error('Error loading leaderboard:', error);
            this.showError();
        }
    }

    async loadCSVData() {
        try {
            const response = await fetch(this.csvFileName);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const csvText = await response.text();
            const data = this.parseCSV(csvText);
            
            if (data.length === 0) {
                throw new Error('No data found in CSV file');
            }
            
            this.processAndDisplayData(data);
            
        } catch (error) {
            console.error('Failed to load CSV:', error);
            throw error;
        }
    }

    parseCSV(csvText) {
        const lines = csvText.trim().split('\n');
        const headers = lines[0].split(',').map(h => h.trim().replace(/"/g, ''));
        
        // Validate required columns
        const requiredColumns = ['Name', 'Conversations', 'Pitches', 'Meetings Booked'];
        const missingColumns = requiredColumns.filter(col => !headers.includes(col));
        
        if (missingColumns.length > 0) {
            throw new Error(`Missing required columns: ${missingColumns.join(', ')}`);
        }
        
        const data = [];
        
        for (let i = 1; i < lines.length; i++) {
            const values = lines[i].split(',').map(v => v.trim().replace(/"/g, ''));
            
            if (values.length !== headers.length) {
                console.warn(`Skipping malformed row ${i + 1}: ${lines[i]}`);
                continue;
            }
            
            const row = {};
            headers.forEach((header, index) => {
                row[header] = values[index];
            });
            
            // Convert numeric fields and validate
            try {
                row.Conversations = parseInt(row.Conversations) || 0;
                row.Pitches = parseInt(row.Pitches) || 0;
                row['Meetings Booked'] = parseInt(row['Meetings Booked']) || 0;
                
                if (row.Name && row.Name.trim()) {
                    data.push(row);
                }
            } catch (error) {
                console.warn(`Skipping invalid row ${i + 1}:`, error);
            }
        }
        
        return data;
    }

    calculateScore(conversations, pitches, meetings) {
        return (conversations * 1) + (pitches * 3) + (meetings * 5);
    }

    processAndDisplayData(data) {
        // Calculate scores and sort
        const processedData = data.map(row => ({
            ...row,
            totalScore: this.calculateScore(row.Conversations, row.Pitches, row['Meetings Booked'])
        }));

        // Sort by total score (descending)
        processedData.sort((a, b) => b.totalScore - a.totalScore);

        // Add rank
        processedData.forEach((row, index) => {
            row.rank = index + 1;
        });

        this.displayLeaderboard(processedData);
    }

    displayLeaderboard(data) {
        this.tableBody.innerHTML = '';

        data.forEach((row, index) => {
            const tr = document.createElement('tr');
            
            // Add top performer classes
            if (index === 0) tr.classList.add('top-performer-1');
            else if (index === 1) tr.classList.add('top-performer-2');
            else if (index === 2) tr.classList.add('top-performer-3');

            tr.innerHTML = `
                <td class="rank-col">
                    <span class="rank-badge ${this.getRankClass(row.rank)}">${row.rank}</span>
                </td>
                <td class="name-col" data-score="Score: ${row.totalScore}">${this.escapeHtml(row.Name)}</td>
                <td class="metric-col">${row.Conversations}</td>
                <td class="metric-col">${row.Pitches}</td>
                <td class="metric-col">${row['Meetings Booked']}</td>
                <td class="score-col">
                    <span class="${this.getScoreClass(row.totalScore)}">${row.totalScore}</span>
                </td>
            `;

            this.tableBody.appendChild(tr);
        });

        this.showLeaderboard();
    }

    getRankClass(rank) {
        switch (rank) {
            case 1: return 'rank-1';
            case 2: return 'rank-2';
            case 3: return 'rank-3';
            default: return 'rank-other';
        }
    }

    getScoreClass(score) {
        if (score >= 50) return 'score-high';
        if (score >= 25) return 'score-medium';
        return 'score-low';
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    showLeaderboard() {
        this.loadingElement.style.display = 'none';
        this.errorElement.style.display = 'none';
        this.leaderboardElement.style.display = 'block';
    }

    showError() {
        this.loadingElement.style.display = 'none';
        this.leaderboardElement.style.display = 'none';
        this.errorElement.style.display = 'block';
    }
}

// Initialize the leaderboard when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new SalesLeaderboard();
});

// Optional: Auto-refresh every 5 minutes (300000 ms)
// Uncomment the line below if you want automatic refresh
// setInterval(() => window.location.reload(), 300000);