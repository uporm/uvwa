let tags = [
  {
    id: '1',
    name: '默认标签',
    type: 1,
  },
  {
    id: '2',
    name: '测试标签',
    type: 1,
  },
  {
    id: '3',
    name: '知识库标签',
    type: 2,
  },
];

export default {
  'GET /uvwa/api/tags': (req: any, res: any) => {
    const { tagType } = req.query;
    let data = tags;
    if (tagType) {
      data = tags.filter((t) => String(t.type) === String(tagType));
    }
    res.json({
      code: 200,
      data,
      message: 'success',
    });
  },

  'POST /uvwa/api/tags': (req: any, res: any) => {
    const { name, type } = req.body;
    const newTag = {
      id: String(tags.length + 1),
      name,
      type,
    };
    tags.push(newTag);
    res.json({
      code: 200,
      data: null,
      message: 'success',
    });
  },

  'PUT /uvwa/api/tags/:id': (req: any, res: any) => {
    const { id } = req.params;
    const { name } = req.body;
    const tag = tags.find((t) => t.id === id);
    if (tag) {
      tag.name = name;
      res.json({
        code: 200,
        data: null,
        message: 'success',
      });
    } else {
      res.json({
        code: 404,
        data: null,
        message: 'Tag not found',
      });
    }
  },

  'DELETE /uvwa/api/tags/:id': (req: any, res: any) => {
    const { id } = req.params;
    tags = tags.filter((t) => t.id !== id);
    res.json({
      code: 200,
      data: null,
      message: 'success',
    });
  },
};
