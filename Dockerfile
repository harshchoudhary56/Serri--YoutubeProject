
FROM node:20-alpine

# Set the working directory in the container
WORKDIR /usr/src/app

# Copy package.json and package-lock.json to install dependencies
COPY package*.json ./

# Install application dependencies
RUN npm install --omit=dev

# Copy the rest of the application code
COPY . .

# Expose the port your application listens on
EXPOSE 3050

# Command to run the application
CMD ["npm", "start" ]