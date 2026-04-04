import sqlite3

def init_db():
    conn = sqlite3.connect('hvac_history.db')
    c = conn.cursor()
    c.execute('''
        CREATE TABLE IF NOT EXISTS predictions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
            current_temp REAL,
            humidity REAL,
            sq_ft INTEGER,
            occupancy INTEGER,
            hvac_type TEXT,
            mode TEXT,
            recommended_temp REAL,
            energy_consumption REAL,
            efficiency_score REAL
        )
    ''')
    conn.commit()
    conn.close()

if __name__ == '__main__':
    init_db()
    print("Database initialized successfully.")