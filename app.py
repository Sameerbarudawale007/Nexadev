from http.server import HTTPServer, BaseHTTPRequestHandler
import os
import datetime
import mimetypes

class SimpleHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        # Map / to index.html
        if self.path == "/":
            file_path = "index.html"
        else:
            # Remove leading /
            file_path = self.path.lstrip("/")
        
        if os.path.exists(file_path) and os.path.isfile(file_path):
            self.send_response(200)
            mime_type, _ = mimetypes.guess_type(file_path)
            if mime_type is None:
                mime_type = "application/octet-stream"
            self.send_header("Content-type", mime_type)
            self.end_headers()
            with open(file_path, "rb") as f:
                self.wfile.write(f.read())
        else:
            self.send_response(404)
            self.end_headers()
            self.wfile.write(b"404 Not Found")

    def do_POST(self):
        if self.path == "/upload":
            content_length = int(self.headers['Content-Length'])
            content_type = self.headers['Content-Type']

            post_data = self.rfile.read(content_length)
            boundary = content_type.split("boundary=")[1].encode()
            parts = post_data.split(b"--" + boundary)

            for part in parts:
                if b"Content-Disposition" in part and b"name=\"resume_file\"" in part:
                    file_data = part.split(b"\r\n\r\n")[1].rstrip(b"\r\n--")
                    header_lines = part.split(b"\r\n")
                    for header in header_lines:
                        if b"Content-Disposition" in header and b"filename=" in header:
                            filename = header.split(b'filename="')[1].split(b'"')[0].decode()
                            break

                    timestamp = datetime.datetime.now().strftime("%Y-%m-%d_%H-%M-%S")
                    new_filename = f"{timestamp}_{filename}"

                    with open(new_filename, "wb") as f:
                        f.write(file_data)

                    self.send_response(200)
                    self.send_header("Content-type", "text/html")
                    self.end_headers()
                    response = f"<h2>Resume uploaded successfully!</h2><p>File Name: {new_filename}</p>"
                    self.wfile.write(response.encode())
                    return

            self.send_response(400)
            self.end_headers()
            self.wfile.write(b"File upload failed.")

if __name__ == "__main__":
    server_address = ('127.0.0.1', 8000)  # Serve on 127.0.0.1
    httpd = HTTPServer(server_address, SimpleHandler)
    print("Server is running at http://127.0.0.1:8000")
    httpd.serve_forever()



