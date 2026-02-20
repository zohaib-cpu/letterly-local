import { UserReq } from '../auth/types/user-req.type';

declare global {
  namespace Express {
    interface Request {
      user: UserReq;
    }

    namespace Multer {
      interface File {
        isDownloadable: boolean;
      }
    }
  }
}
