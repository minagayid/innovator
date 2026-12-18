import hashlib,runpy,sys
if not hasattr(hashlib,'file_digest'):
    def file_digest(f,alg):
        h=hashlib.new(alg)
        for chunk in iter(lambda: f.read(65536), b''): h.update(chunk)
        return h
    hashlib.file_digest=file_digest
sys.argv=sys.argv[1:]
runpy.run_path(sys.argv[0], run_name='__main__')
