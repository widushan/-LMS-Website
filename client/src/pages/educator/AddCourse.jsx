import React, { useRef, useState, useEffect, useContext } from 'react'
import { useParams } from 'react-router-dom';
import uniqid from 'uniqid';
import Quill from 'quill';
import { assets } from '../../assets/assets';
import { AppContext } from '../../context/AppContext';
import Loading from '../../components/student/Loading';
import { toast } from 'react-toastify';
import axios from 'axios';

const AddCourse = () => {

  const { courseId } = useParams();
  const isEditMode = Boolean(courseId);

  const { backendUrl, getToken, navigate, fetchAllCourses, isEducator } = useContext(AppContext)

  const quillRef = useRef(null);
  const editorRef = useRef(null);

  const [loadingCourse, setLoadingCourse] = useState(isEditMode);
  const [submitting, setSubmitting] = useState(false);

  const [courseTitle, setCourseTitle] = useState('');
  const [courseDescription, setCourseDescription] = useState('');
  const [coursePrice, setCoursePrice] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [isPublished, setIsPublished] = useState(true);
  const [image, setImage] = useState(null);
  const [existingThumbnail, setExistingThumbnail] = useState('');
  const [chapters, setChapters] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [currentChapterId, setCurrentChapterId] = useState(null);
  const [editingLectureIndex, setEditingLectureIndex] = useState(null);

  const [lectureDetails, setLectureDetails] = useState({
      lectureTitle: '',
      lectureDuration: '',
      lectureUrl: '',
      isPreviewFree: false,
  });

  // Load course details when editing, or reset form when switching to add mode
  useEffect(() => {
    const loadCourse = async () => {
      if (!courseId) {
        setLoadingCourse(false);
        setCourseTitle('');
        setCourseDescription('');
        setCoursePrice(0);
        setDiscount(0);
        setIsPublished(true);
        setImage(null);
        setExistingThumbnail('');
        setChapters([]);
        if (quillRef.current) {
          quillRef.current.root.innerHTML = '';
        }
        return;
      }

      if (!isEducator) {
        return;
      }

      try {
        setLoadingCourse(true);
        quillRef.current = null;
        const token = await getToken();
        const { data } = await axios.get(`${backendUrl}/api/educator/course/${courseId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });

        if (data.success && data.course) {
          const course = data.course;
          setCourseTitle(course.courseTitle || '');
          setCourseDescription(course.courseDescription || '');
          setCoursePrice(course.coursePrice ?? 0);
          setDiscount(course.discount ?? 0);
          setIsPublished(course.isPublished !== false);
          setExistingThumbnail(course.courseThumbnail || '');
          setImage(null);
          setChapters(
            (course.courseContent || []).map((chapter) => ({
              ...chapter,
              collapsed: false,
            }))
          );
        } else {
          toast.error(data.message || 'Failed to load course');
          navigate('/educator/my-courses');
        }
      } catch (error) {
        toast.error(error.message);
        navigate('/educator/my-courses');
      } finally {
        setLoadingCourse(false);
      }
    };

    loadCourse();
  }, [courseId, isEducator]);

  // Initialize Quill once editor DOM is mounted, and populate description in edit mode
  useEffect(() => {
    if (!loadingCourse && editorRef.current) {
      if (!quillRef.current) {
        quillRef.current = new Quill(editorRef.current, {
          theme: 'snow',
        });
      }
      if (isEditMode) {
        quillRef.current.root.innerHTML = courseDescription || '';
      }
    }
  }, [loadingCourse, isEditMode, courseDescription]);


  const handleChapter = (action, chapterId) => {
    if (action === 'add') {
      const title = prompt('Enter Chapter Name:');
      if (title && title.trim()) {
        const newChapter = {
          chapterId: uniqid(),
          chapterTitle: title.trim(),
          chapterContent: [],
          collapsed: false,
          chapterOrder: chapters.length > 0 ? chapters.slice(-1)[0].chapterOrder + 1 : 1,
        };
        setChapters([...chapters, newChapter]);
      }
    } else if (action === 'rename') {
      const target = chapters.find((chapter) => chapter.chapterId === chapterId);
      const newTitle = prompt('Edit Chapter Name:', target?.chapterTitle || '');
      if (newTitle && newTitle.trim()) {
        setChapters(
          chapters.map((chapter) =>
            chapter.chapterId === chapterId ? { ...chapter, chapterTitle: newTitle.trim() } : chapter
          )
        );
      }
    } else if (action === 'remove') {
      setChapters(chapters.filter((chapter) => chapter.chapterId !== chapterId));
    } else if (action === 'toggle') {
      setChapters(
        chapters.map((chapter) =>
          chapter.chapterId === chapterId ? { ...chapter, collapsed: !chapter.collapsed } : chapter
        )
      );
    }
  };


  const handleLecture = (action, chapterId, lectureIndex) => {
    if (action === 'add') {
      setCurrentChapterId(chapterId);
      setEditingLectureIndex(null);
      setLectureDetails({
        lectureTitle: '',
        lectureDuration: '',
        lectureUrl: '',
        isPreviewFree: false,
      });
      setShowPopup(true);
    } else if (action === 'edit') {
      const chapter = chapters.find((ch) => ch.chapterId === chapterId);
      const lecture = chapter?.chapterContent?.[lectureIndex];
      if (!lecture) return;
      setCurrentChapterId(chapterId);
      setEditingLectureIndex(lectureIndex);
      setLectureDetails({
        lectureTitle: lecture.lectureTitle || '',
        lectureDuration: lecture.lectureDuration ?? '',
        lectureUrl: lecture.lectureUrl || '',
        isPreviewFree: Boolean(lecture.isPreviewFree),
      });
      setShowPopup(true);
    } else if (action === 'remove') {
      setChapters(
        chapters.map((chapter) => {
          if (chapter.chapterId === chapterId) {
            return {
              ...chapter,
              chapterContent: chapter.chapterContent.filter((_, idx) => idx !== lectureIndex),
            };
          }
          return chapter;
        })
      );
    }
  };


  const saveLecture = () => {
    if (!lectureDetails.lectureTitle.trim() || !lectureDetails.lectureUrl.trim()) {
      toast.error('Please enter lecture title and URL');
      return;
    }

    setChapters(
      chapters.map((chapter) => {
        if (chapter.chapterId === currentChapterId) {
          if (editingLectureIndex !== null) {
            const updatedContent = chapter.chapterContent.map((lec, idx) =>
              idx === editingLectureIndex
                ? {
                    ...lec,
                    lectureTitle: lectureDetails.lectureTitle.trim(),
                    lectureDuration: Number(lectureDetails.lectureDuration) || 0,
                    lectureUrl: lectureDetails.lectureUrl.trim(),
                    isPreviewFree: Boolean(lectureDetails.isPreviewFree),
                  }
                : lec
            );
            return { ...chapter, chapterContent: updatedContent };
          }

          const newLecture = {
            lectureTitle: lectureDetails.lectureTitle.trim(),
            lectureDuration: Number(lectureDetails.lectureDuration) || 0,
            lectureUrl: lectureDetails.lectureUrl.trim(),
            isPreviewFree: Boolean(lectureDetails.isPreviewFree),
            lectureOrder: chapter.chapterContent.length > 0 ? chapter.chapterContent.slice(-1)[0].lectureOrder + 1 : 1,
            lectureId: uniqid()
          };
          return { ...chapter, chapterContent: [...chapter.chapterContent, newLecture] };
        }
        return chapter;
      })
    );

    setShowPopup(false);
    setEditingLectureIndex(null);
    setLectureDetails({
      lectureTitle: '',
      lectureDuration: '',
      lectureUrl: '',
      isPreviewFree: false,
    });
  };


  const handleSubmit = async (e) => {
    try {
      e.preventDefault();

      if (!isEditMode && !image) {
        toast.error('Thumbnail Not Selected');
        return;
      }

      setSubmitting(true);

      const sanitizedChapters = chapters.map((chapter, chapterIdx) => ({
        chapterId: chapter.chapterId,
        chapterOrder: chapterIdx + 1,
        chapterTitle: chapter.chapterTitle,
        chapterContent: (chapter.chapterContent || []).map((lecture, lectureIdx) => ({
          lectureId: lecture.lectureId,
          lectureTitle: lecture.lectureTitle,
          lectureDuration: Number(lecture.lectureDuration) || 0,
          lectureUrl: lecture.lectureUrl,
          isPreviewFree: Boolean(lecture.isPreviewFree),
          lectureOrder: lectureIdx + 1,
        })),
      }));

      const courseData = {
        courseTitle,
        courseDescription: quillRef.current.root.innerHTML,
        coursePrice: Number(coursePrice),
        discount: Number(discount),
        isPublished,
        courseContent: sanitizedChapters,
      };

      const formData = new FormData();
      formData.append('courseData', JSON.stringify(courseData));
      if (image) {
        formData.append('image', image);
      }

      const token = await getToken();

      const { data } = isEditMode
        ? await axios.put(
            `${backendUrl}/api/educator/course/${courseId}`,
            formData,
            { headers: { Authorization: `Bearer ${token}` } }
          )
        : await axios.post(
            `${backendUrl}/api/educator/add-course`,
            formData,
            { headers: { Authorization: `Bearer ${token}` } }
          );

      if (data.success) {
        toast.success(data.message);
        fetchAllCourses();
        if (isEditMode) {
          navigate('/educator/my-courses');
        } else {
          setCourseTitle('');
          setCoursePrice(0);
          setDiscount(0);
          setIsPublished(true);
          setImage(null);
          setChapters([]);
          quillRef.current.root.innerHTML = '';
        }
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSubmitting(false);
    }
  };


  if (loadingCourse) {
    return <Loading />;
  }

  const thumbnailPreview = image ? URL.createObjectURL(image) : existingThumbnail;

  return (

    <div className='h-screen overflow-scroll flex flex-col items-start justify-between md:p-8 md:pb-0 p-4 pt-8 pb-0'>
      <form onSubmit={handleSubmit} className='flex flex-col gap-4 max-w-md w-full text-gray-500'>

        <div className='flex items-center justify-between'>
          <h2 className='text-lg font-medium text-gray-800'>
            {isEditMode ? 'Edit Course' : 'Add New Course'}
          </h2>
          {isEditMode && (
            <button
              type='button'
              onClick={() => navigate('/educator/my-courses')}
              className='text-sm text-blue-600 hover:underline cursor-pointer'
            >
              ← Back to My Courses
            </button>
          )}
        </div>

        <div className='flex flex-col gap-1'>
          <p>Course Title</p>
          <input onChange={e => setCourseTitle(e.target.value)} value={courseTitle} type="text" placeholder='Type here' className='outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500' required />
        </div>

        <div className='flex flex-col gap-1'>
          <p>Course Description</p>
          <div ref={editorRef}></div>
        </div>

        <div className='flex items-center justify-between flex-wrap gap-3'>
          <div className='flex flex-col gap-1'>
            <p>Course Price</p>
            <input onChange={(e) => setCoursePrice(e.target.value)} value={coursePrice} type="number" placeholder="0" className='outline-none md:py-2.5 py-2 w-28 px-3 rounded border border-gray-500' required />
          </div>
          <div className="flex md:flex-row flex-col items-center gap-3">
            <p>Course Thumbnail</p>
            <label htmlFor='thumbnailImage' className='flex items-center gap-3'>
              <img src={assets.file_upload_icon} alt="" className='p-3 bg-blue-500 rounded cursor-pointer' />
              <input type="file" id='thumbnailImage' onChange={e => setImage(e.target.files[0])} accept="image/*" hidden />
              {thumbnailPreview && (
                <img className="max-h-10 rounded" src={thumbnailPreview} alt="Thumbnail preview" />
              )}
            </label>
          </div>
        </div>

        <div className='flex items-center justify-between flex-wrap gap-4'>
          <div className='flex flex-col gap-1'>
            <p>Discount %</p>
            <input onChange={e => setDiscount(e.target.value)} value={discount}
              type="number" placeholder="0" min={0} max={100} className="outline-none md:py-2.5 py-2 w-28 px-3 rounded border border-gray-500" required />
          </div>

          <label className='flex items-center gap-2 cursor-pointer mt-5'>
            <input
              type="checkbox"
              className='scale-125'
              checked={isPublished}
              onChange={(e) => setIsPublished(e.target.checked)}
            />
            <span className='text-sm text-gray-700'>Publish Course</span>
          </label>
        </div>

        {/*Adding & editing chapters & lectures*/}
        <div>
          {chapters.map((chapter, chapterIndex) => (
            <div key={chapter.chapterId || chapterIndex} className="bg-white border rounded-lg mb-4">
              <div className="flex justify-between items-center p-4 border-b gap-2">
                <div className='flex items-center min-w-0'>
                  <img 
                    src={assets.dropdown_icon} 
                    width={14} 
                    alt="" 
                    className={`mr-2 cursor-pointer transition-all shrink-0 ${chapter.collapsed && "-rotate-90"} `} 
                    onClick={() => handleChapter('toggle', chapter.chapterId)}
                  />
                  <span className="font-semibold truncate">{chapter.chapterTitle}</span>
                </div>
                <div className='flex items-center gap-3 shrink-0'>
                  <span className='text-gray-500 text-xs'>{chapter.chapterContent.length} Lectures</span>
                  <button
                    type='button'
                    onClick={() => handleChapter('rename', chapter.chapterId)}
                    className='text-xs text-blue-600 hover:underline cursor-pointer'
                  >
                    Rename
                  </button>
                  <img src={assets.cross_icon} alt="" className='cursor-pointer'
                   onClick={() => handleChapter('remove', chapter.chapterId)} />
                </div>
              </div>
              {!chapter.collapsed && (
              <div className="p-4">
                {chapter.chapterContent.map((lecture, lectureIndex) => (
                  <div key={lecture.lectureId || lectureIndex} className="flex justify-between items-center gap-2 mb-2">
                    <span className="text-sm">
                      {lectureIndex + 1}. {lecture.lectureTitle} - {lecture.lectureDuration} mins - 
                      <a href={lecture.lectureUrl} target="_blank" rel="noreferrer" className="text-blue-500"> Link</a> - 
                      {lecture.isPreviewFree ? 'Free Preview' : 'Paid'}
                    </span>
                    <div className='flex items-center gap-2 shrink-0'>
                      <button
                        type='button'
                        onClick={() => handleLecture('edit', chapter.chapterId, lectureIndex)}
                        className='text-xs text-blue-600 hover:underline cursor-pointer'
                      >
                        Edit
                      </button>
                      <img src={assets.cross_icon} alt="" className='cursor-pointer'
                       onClick={() => handleLecture('remove', chapter.chapterId, lectureIndex)} />
                    </div>
                  </div>
                ))}
                <div className='inline-flex bg-gray-100 p-2 rounded cursor-pointer mt-2 text-sm'
                  onClick={() => handleLecture('add', chapter.chapterId)}>+ Add Lecture</div>
              </div>
            )}
            </div>
          ))}
          <div className='flex justify-center items-center bg-blue-100 p-2 rounded-lg cursor-pointer'
            onClick={() => handleChapter('add')}>+ Add Chapter</div>
            {showPopup && (
              <div className='fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50 z-50'>
                <div className="bg-white text-gray-700 p-4 rounded relative w-full max-w-80">
                  <h2 className="text-lg font-semibold mb-4">
                    {editingLectureIndex !== null ? 'Edit Lecture' : 'Add Lecture'}
                  </h2>

                  <div className="mb-2">
                    <p>Lecture Title</p>
                    <input
                      type="text"
                      className="mt-1 block w-full border rounded py-1 px-2"
                      value={lectureDetails.lectureTitle}
                      onChange={(e) => setLectureDetails({ ...lectureDetails, lectureTitle: e.target.value })}
                    />
                  </div>

                  <div className="mb-2">
                    <p>Duration (minutes)</p>
                    <input
                      type="number"
                      className="mt-1 block w-full border rounded py-1 px-2"
                      value={lectureDetails.lectureDuration}
                      onChange={(e) => setLectureDetails({ ...lectureDetails, lectureDuration: e.target.value })}
                    />
                  </div>

                  <div className="mb-2">
                    <p>Lecture Url</p>
                    <input
                      type="text"
                      className="mt-1 block w-full border rounded py-1 px-2"
                      value={lectureDetails.lectureUrl}
                      onChange={(e) => setLectureDetails({ ...lectureDetails, lectureUrl: e.target.value })}
                    />
                  </div>

                  <div className="flex gap-2 my-4">
                    <p>Is Preview Free?</p>
                    <input
                      type="checkbox"
                      className='mt-1 scale-125'
                      checked={lectureDetails.isPreviewFree}
                      onChange={(e) => setLectureDetails({ ...lectureDetails, isPreviewFree: e.target.checked })}
                    />
                  </div>

                  <button type='button' className="w-full bg-blue-500 text-white px-4 py-2 rounded cursor-pointer"
                    onClick={saveLecture}>
                    {editingLectureIndex !== null ? 'Save Changes' : 'Add'}
                  </button>

                  <img onClick={() => { setShowPopup(false); setEditingLectureIndex(null); }} src={assets.cross_icon} className='absolute top-4 right-4 w-4 cursor-pointer' alt="" />

                </div>
              </div>
            )}
          </div>

          <div className='flex items-center gap-3 my-4'>
            <button
              type="submit"
              disabled={submitting}
              className='bg-black text-white w-max py-2.5 px-8 rounded cursor-pointer disabled:opacity-60'
            >
              {submitting ? 'SAVING...' : isEditMode ? 'UPDATE' : 'ADD'}
            </button>
            {isEditMode && (
              <button
                type="button"
                onClick={() => navigate('/educator/my-courses')}
                className='border border-gray-400 text-gray-700 py-2.5 px-6 rounded cursor-pointer'
              >
                Cancel
              </button>
            )}
          </div>

      </form>
    </div>

  )

}

export default AddCourse
