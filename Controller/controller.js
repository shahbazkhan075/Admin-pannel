import Data from "../Models/models.js"
import cloudinary from 'cloudinary';

const Home = (req, res) => {
    res.write("home page")
    res.end()
}

cloudinary.v2.config({
    cloud_name: 'drjkbalvy',
    api_key: '362274417222687',
    api_secret: 'IyJ2YrpT0Wu532_zcw3L9sGgxfc' // Click 'View API Keys' above to copy your API secret
});

const addUser = async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILES:", req.files);

    const { name, email, password, address } = req.body;
    
    if (!name || !email || !password || !address) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await Data.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "Email already exists" });
    }

    const file = req.files.profileImage;

    const result = await cloudinary.v2.uploader.upload(
      file.tempFilePath
    );
    console.log("CLOUDINARY RESULT:", result)
    const newUser = await Data.create({
      name,
      email,
      password,
      address,
      image: result.secure_url,
      publicImg_url: result.public_id
    });

    res.status(201).json({
      message: "User added successfully",
      user: newUser,
    });
  } catch (error) {
    console.log("ADD USER ERROR:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


const getUser = async (req, res) => {
    try {
        const users = await Data.find();
        res.status(200).json({
            status: 200,
            Users: users
        })
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
}

const updateUser = async (req, res) => {
    try {
        const _id = req.params.id;
        const { name, email, password, address, image } = req.body;

        const existingUser = await Data.findById(_id);
        if (!existingUser) {
            return res.status(404).json(
                {
                    message: "User not found"
                });
        }

        const updatedUser = await Data.findByIdAndUpdate(
            _id,
            { name, email, password, address, image },
            { new: true }
        );

        res.status(200).json({
            status: 200,
            message: "User updated successfully",
            user: updatedUser,
        });
    } catch (error) {
        res.status(500).json({
            message: "Internal Server Error",
            error: error.message,
        });
    }
};


const deleteUser = async (req, res) => {
    try {
        const id = req.params.id;

        const existingUser = await Data.findById(id);
        if (!existingUser) {
            return res.status(404).json({
                status: 404,
                message: "User not found",
            });
        }

        // Delete the user
        const deletedUser = await Data.findByIdAndDelete(id);

        res.status(200).json({
            status: 200,
            message: "User deleted successfully",
            data: deletedUser,
        });
    } catch (error) {
        res.status(500).json({
            status: 500,
            message: "Internal Server Error",
            error: error.message,
        });
    }
};

export { Home, addUser, getUser, updateUser, deleteUser }