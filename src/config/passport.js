const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const User = require("../models/User");

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL,
    },

    async (accessToken, refreshToken, profile, done) => {
      try {
        const email = profile.emails[0].value;

        let user = await User.findOne({
          email,
          isDeleted: false,
        });

        // Existing user
        if (user) {
          if (!user.googleId) {
            user.googleId = profile.id;
            user.authProvider = "google";
            user.profilePicture =
              profile.photos[0]?.value || "";

            await user.save();
          }

          return done(null, user);
        }

        // New user
        user = await User.create({
          name: profile.displayName,
          email,
          googleId: profile.id,
          authProvider: "google",
          profilePicture:
            profile.photos[0]?.value || "",

          // Required fields in your schema
          age: 0,
          dob: "Not Provided",
          address: "Not Provided",

          password: null,
        });

        return done(null, user);
      } catch (error) {
        return done(error, null);
      }
    }
  )
);

module.exports = passport;