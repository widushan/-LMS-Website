import { clerkClient } from '@clerk/express'
import Course from '../models/Course.js'
import { v2 as cloudinary } from 'cloudinary'
import { Purchase } from '../models/Purchase.js'
import User from '../models/User.js'

// update role to educator
export const updateRoleToEducator = async (req, res)=>{
    try {
        const userId = req.auth().userId
        
        await clerkClient.users.updateUserMetadata(userId, {
            publicMetadata:{
                role: 'educator',
            }
        })
        
        res.json({ success: true, message: 'You can publish a course now' })
        
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}


// Add New Course
export const addCourse = async (req, res)=>{
    try {
        const { courseData } = req.body
        const imageFile = req.file
        const educatorId = req.auth().userId
        
        if(!imageFile){
            return res.json({ success: false, message: 'Thumbnail Not Attached' })
        }
        
        const parsedCourseData = await JSON.parse(courseData)
        parsedCourseData.educator = educatorId
        const newCourse = await Course.create(parsedCourseData)
        const imageUpload = await cloudinary.uploader.upload(imageFile.path)
        newCourse.courseThumbnail = imageUpload.secure_url
        await newCourse.save()

        res.json({ success: true, message: 'Course Added' })
        
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}


// Get Single Course for Editing (full content including all lecture URLs)
export const getEducatorCourseById = async (req, res)=>{
    try {
        const { id } = req.params
        const educatorId = req.auth().userId
        const course = await Course.findById(id)

        if(!course){
            return res.json({ success: false, message: 'Course Not Found' })
        }

        if(course.educator !== educatorId){
            return res.json({ success: false, message: 'Unauthorized Access' })
        }

        res.json({ success: true, course })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}


// Update Existing Course
export const updateCourse = async (req, res)=>{
    try {
        const { id } = req.params
        const { courseData } = req.body
        const imageFile = req.file
        const educatorId = req.auth().userId

        const course = await Course.findById(id)

        if(!course){
            return res.json({ success: false, message: 'Course Not Found' })
        }

        if(course.educator !== educatorId){
            return res.json({ success: false, message: 'Unauthorized Access' })
        }

        const parsedCourseData = JSON.parse(courseData)

        course.courseTitle = parsedCourseData.courseTitle
        course.courseDescription = parsedCourseData.courseDescription
        course.coursePrice = Number(parsedCourseData.coursePrice)
        course.discount = Number(parsedCourseData.discount)

        if(typeof parsedCourseData.isPublished === 'boolean'){
            course.isPublished = parsedCourseData.isPublished
        }

        if(Array.isArray(parsedCourseData.courseContent)){
            course.courseContent = parsedCourseData.courseContent.map((chapter, chapterIdx) => ({
                chapterId: chapter.chapterId,
                chapterOrder: chapterIdx + 1,
                chapterTitle: chapter.chapterTitle,
                chapterContent: Array.isArray(chapter.chapterContent)
                    ? chapter.chapterContent.map((lecture, lectureIdx) => ({
                        lectureId: lecture.lectureId,
                        lectureTitle: lecture.lectureTitle,
                        lectureDuration: Number(lecture.lectureDuration) || 0,
                        lectureUrl: lecture.lectureUrl,
                        isPreviewFree: Boolean(lecture.isPreviewFree),
                        lectureOrder: lectureIdx + 1,
                    }))
                    : [],
            }))
        }

        if(imageFile){
            const imageUpload = await cloudinary.uploader.upload(imageFile.path)
            course.courseThumbnail = imageUpload.secure_url
        }

        await course.save()

        res.json({ success: true, message: 'Course Updated', course })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}


// Get Educator Courses
export const getEducatorCourses = async (req, res)=>{
    try {
        const educator = req.auth().userId
        const courses = await Course.find({educator})
        res.json({ success: true, courses })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}


// Get Educator Dashboard Data (Total Earning,  Enrolled Students, No of Courses)
export const educatorDashboardData = async (req, res)=>{
    try {
        const educator = req.auth().userId;
        const courses = await Course.find({educator});
        const totalCourses = courses.length;

        const courseIds = courses.map(course => course._id);

        // Calculate total earnings from purchases
        const purchases = await Purchase.find({
            courseId: {$in: courseIds},
            status: 'completed'
        });

        const totalEarnings = purchases.reduce((sum, purchase)=> sum + purchase.amount, 0)

        // Collect unique enrolled student IDs with their course titles
        const enrolledStudentsData = [];
        for(const course of courses){
            const students = await User.find({
                _id: {$in: course.enrolledStudents}
            }, 'name imageUrl');

            students.forEach(student => {
                enrolledStudentsData.push({
                    courseTitle: course.courseTitle,
                    student
                });
            });
        }

        res.json({success: true, dashboardData: {
            totalEarnings, enrolledStudentsData, totalCourses
        } })

    } catch (error) {
        res.json({ success: false, message:error.message }) 
    }
}


// Get Enrolled Students Data with Purchase Data
export const getEnrolledStudentsData = async (req, res)=>{
    try {
        const educator = req.auth().userId;
        const courses = await Course.find({educator});
        const courseIds = courses.map(course => course._id);

        const purchases = await Purchase.find({
            courseId: { $in: courseIds },
            status: 'completed'
        }).populate('userId', 'name imageUrl').populate('courseId', 'courseTitle')

        const enrolledStudents = purchases.map(purchase => ({
            student: purchase.userId,
            courseTitle: purchase.courseId.courseTitle,
            purchaseDate: purchase.createdAt
        }));

        res.json({success: true, enrolledStudents})

    } catch (error) {
        res.json({ success: false, message:error.message }) 
    }
}
