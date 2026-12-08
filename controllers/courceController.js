

const addCourse = async (req, res) => {
    try {
        const { courseName, courseDescription, courseDuration } = req.body;
        const course = await Course.create({ courseName, courseDescription, courseDuration });
        res.status(201).json({ message: 'Course added successfully', course });
    } catch (error) {
        console.error('Error adding course:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};
    