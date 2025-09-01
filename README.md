YouTube Video Fetcher API:

- This project provides a robust and scalable API for fetching and managing the latest YouTube videos for a given search query. It is built using Node.js and designed to run continuously in the background, ensuring the video data is always up-to-date. The project is also fully Dockerized for easy deployment and management.

Features:

- Background Data Fetching: The server runs a background job that continuously calls the YouTube Data API to fetch the latest videos for a predefined search query. This process is asynchronous and runs at a configurable interval (e.g., every 10 seconds).

Persistent Storage: Video data is stored in a database with appropriate indexing to ensure fast and efficient data retrieval. The following fields are stored for each video:

- title

- description

- publishingDateTime

- thumbnails (URLs)

Multiple API Key Support: The application is configured to accept multiple YouTube API keys. If the daily quota is exhausted on one key, the application automatically switches to the next available key, ensuring uninterrupted data fetching.

Paginated GET API: A primary API endpoint to fetch the stored video data in a paginated response, sorted in reverse chronological order of their publishing date.

Optimized Search API: A search API to query the stored videos based on their title and description. The search is optimized to support partial matching of search queries in either field.

Docker Support: The entire project is Dockerized, allowing for seamless deployment and consistent behavior across different environments.

Scalability & Optimization: The architecture is designed to be scalable and optimized for performance, handling continuous background tasks and serving API requests efficiently.

Getting Started
Prerequisites
Node.js (v14 or higher)

npm

Docker (if you plan to use Docker)

Installation
Clone the repository:

git clone <your-repository-url>
cd <your-repository-name>

Install the dependencies :

npm install

Note: You can add as many API keys as you have. The application will cycle through them as needed.

Running the Application
To start the server, run the following command:

npm start

The server will begin fetching videos in the background and will be ready to serve API requests.
