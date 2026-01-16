let apps = [
  {
    id: '1',
    type: 1,
    folderId: 'root',
    name: '示例工作流一',
    description: '这是一个示例工作流应用',
    tagIds: [],
    updatedTime: new Date().toISOString(),
  },
  {
    id: '2',
    type: 2,
    folderId: 'root',
    name: '示例对话式应用',
    description: '这是一个示例对话式应用',
    tagIds: [],
    updatedTime: new Date().toISOString(),
  },
];

let appSpecs: Record<string, string> = {};

export default {
  // GET /apps -> listApps
  'GET /uvwa/api/apps': (req: any, res: any) => {
    res.json({
      code: 200,
      data: apps,
      message: 'success',
    });
  },

  // POST /apps -> createApp
  'POST /uvwa/api/apps': (req: any, res: any) => {
    const { folderId, name, description, appType } = req.body;
    const newApp = {
      id: String(apps.length + 1),
      type: appType,
      folderId,
      name,
      description,
      tagIds: [],
      updatedTime: new Date().toISOString(),
    };
    apps.push(newApp);
    res.json({
      code: 200,
      data: newApp,
      message: 'success',
    });
  },

  // PUT /apps/:id -> updateApp
  'PUT /uvwa/api/apps/:id': (req: any, res: any) => {
    const { id } = req.params;
    const index = apps.findIndex((app) => app.id === id);
    if (index !== -1) {
      apps[index] = {
        ...apps[index],
        ...req.body,
        id: apps[index].id,
        updatedTime: new Date().toISOString(),
      };
      res.json({
        code: 200,
        data: null,
        message: 'success',
      });
    } else {
      res.json({
        code: 404,
        data: null,
        message: 'App not found',
      });
    }
  },

  // DELETE /apps/:id -> deleteApp
  'DELETE /uvwa/api/apps/:id': (req: any, res: any) => {
    const { id } = req.params;
    apps = apps.filter((app) => app.id !== id);
    delete appSpecs[id];
    res.json({
      code: 200,
      data: null,
      message: 'success',
    });
  },

  // POST /apps/:id/clone -> cloneApp
  'POST /uvwa/api/apps/:id/clone': (req: any, res: any) => {
    const { id } = req.params;
    const source = apps.find((app) => app.id === id);
    if (source) {
      const newId = String(apps.length + 1);
      const clonedApp = {
        ...source,
        id: newId,
        name: `${source.name}-副本`,
        updatedTime: new Date().toISOString(),
      };
      apps.push(clonedApp);
      if (appSpecs[id]) {
        appSpecs[newId] = appSpecs[id];
      }
      res.json({
        code: 200,
        data: null,
        message: 'success',
      });
    } else {
      res.json({
        code: 404,
        data: null,
        message: 'App not found',
      });
    }
  },

  // GET /apps/:id/spec -> getAppSpec
  'GET /uvwa/api/apps/:id/spec': (req: any, res: any) => {
    const { id } = req.params;
    const spec = appSpecs[id] || '';
    res.json({
      code: 200,
      data: spec,
      message: 'success',
    });
  },

  // PUT /apps/:id/spec -> updateAppSpec
  'PUT /uvwa/api/apps/:id/spec': (req: any, res: any) => {
    const { id } = req.params;
    const { spec } = req.body;
    appSpecs[id] = spec;
    res.json({
      code: 200,
      data: null,
      message: 'success',
    });
  },

  // PUT /apps/:id/tags -> updateAppTag
  'PUT /uvwa/api/apps/:id/tags': (req: any, res: any) => {
    const { id } = req.params;
    const { tagIds } = req.body;
    const app = apps.find((a) => a.id === id);
    if (app) {
      app.tagIds = tagIds || [];
      res.json({
        code: 200,
        data: null,
        message: 'success',
      });
    } else {
      res.json({
        code: 404,
        data: null,
        message: 'App not found',
      });
    }
  },
};
