# Stage 1: Build the Spring Boot application using Maven
FROM maven:3.9.6-eclipse-temurin-21-alpine AS build
WORKDIR /app

# Copy the pom.xml and source code
COPY backend/pom.xml backend/pom.xml
COPY backend/src backend/src

# Package the application jar
RUN mvn -f backend/pom.xml clean package -DskipTests

# Stage 2: Create the runtime container with Java JRE
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app

# Copy the generated jar from Stage 1
COPY --from=build /app/backend/target/hopeconnect-backend-0.0.1-SNAPSHOT.jar app.jar

# Expose port 8080
EXPOSE 8080

# Run the jar file
ENTRYPOINT ["java", "-jar", "app.jar"]
