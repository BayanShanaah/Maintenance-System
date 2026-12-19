
const express = require('express');
const router = express.Router();


router.get('/', (req, res) => {
    res.render('home', {
        title: 'Home',
        intro: 'A simple website where building users can report maintenance problems and follow them until they are fixed, instead of relying on phone calls, messages and word of mouth.',
        currentPage: 'home'
    });
});

router.get('/about', (req, res) => {
    res.render('about', {
      title: 'About',
      currentPage: 'about'
    });
});


router.get('/features', (req, res) => {
  const features = [
    {
      title: 'Report an issue',
      description: 'Report maintenance issues quickly by choosing a category and describing the problem.'
    },
    {
      title: 'Track progress',
      description:'Follow the progress of each report from submitted to resolved.'
    },
    {
      title: 'Organize categories',
      description:'Group maintenance issues into clear categories so each request reaches the right place.'
    },
    {
      title: 'Administrator management',
      description:'Helping administrators manage requests: review, update and close reports in one place.'
    }
  ];

  res.render('features', {
    title: 'Features',
    features: features,
    currentPage: 'features'
  });
});


router.get('/contact', (req, res) => {
    res.render('contact', {
    currentPage: 'contact'
  });
});

router.get('/login', (req, res) => {
    res.render('login', {
    currentPage: 'login'
  });
});

router.get('/layout-demo', (req, res) => {
    res.render('layout-demo');
});


const sampleItems = [
  {
    id: 1,
    title: 'Broken air conditioner',
    category: 'HVAC',
    building: 'Engineering Building',
    room: 'Room 204',
    description: 'The air conditioner in the lecture hall is not cooling and makes a loud noise when it is turned on.',
    priority: 'High',
    status: 'Open',
    reportedDate: '2026-11-10'
  },
  {
    id: 2,
    title: 'Water leak under the sink',
    category: 'Plumbing',
    building: 'Library',
    room: 'Ground floor restroom',
    description: 'Water is leaking from the pipe under the sink and the floor stays wet, which is a slipping risk.',
    priority: 'Medium',
    status: 'In Progress',
    reportedDate: '2026-11-14'
  },
  {
    id: 3,
    title: 'Flickering ceiling lights',
    category: 'Electrical',
    building: 'Science Building',
    room: 'Lab 3',
    description: 'Two ceiling lights keep flickering during the day, which makes it hard for students to work.',
    priority: 'Low',
    status: 'Resolved',
    reportedDate: '2026-11-02'
  },
  {
    id: 4,
    title: 'Damaged classroom door lock',
    category: 'Security',
    building: 'Business Building',
    room: 'Room 110',
    description: 'The door lock is broken, so the classroom cannot be locked at the end of the day.',
    priority: 'High',
    status: 'Open',
    reportedDate: '2026-11-18'
  }
];


router.get('/items', (req, res) => {
    res.render('items', {
      title: 'Maintenance Items',
      items: sampleItems,
      currentPage: 'items'
    });
});

 

router.get('/item/:id', (req, res) => {
    const id = parseInt(req.params.id, 10);

    const item = sampleItems.find((i) => i.id === id);

    if (!item) {
        return res.status(404).render('item-detail', {
            title: 'Item not found',
            currentPage: 'features',
            item: null,
            requestedId: req.params.id
        });
    }

    res.render('item-detail', {
        title: item.title,
        currentPage: 'features',
        item: item,
        requestedId: req.params.id
    });
});

 
router.sampleItems = sampleItems;


module.exports = router;
