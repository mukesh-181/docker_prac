# Step 1: Use official Node.js image
FROM node:20-alpine

# Step 2: Set working directory inside container
WORKDIR /app

# Step 3: Copy package files
COPY package*.json ./

# Step 4: Install dependencies
RUN npm install

#curl 
RUN apk add --no-cache curl

# Step 5: Copy the rest of the application code
COPY . .

# Step 6: Expose backend port
EXPOSE 5000

# Step 7: Start the server
CMD ["npm", "run", "dev"]